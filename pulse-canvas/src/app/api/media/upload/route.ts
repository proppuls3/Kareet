/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/app/api/media/upload/route.ts
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

import { NextResponse } from 'next/server';
import sharp from 'sharp';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';
import { createClient } from '@/utils/supabase/server';

export const maxDuration = 300; // 5 minute max duration for WASM processing

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');

    let processedBuffer: Buffer;
    let contentType: string;
    let fileExtension: string;

    if (isImage) {
      // SERVER-SIDE IMAGE COMPRESSION (libvips / sharp)
      const arrayBuffer = await file.arrayBuffer();
      processedBuffer = await sharp(arrayBuffer)
        .resize({ width: 1920, withoutEnlargement: true })
        .avif({ quality: 80, effort: 4 }) // Highly compressed AVIF
        .toBuffer();
      contentType = 'image/avif';
      fileExtension = 'avif';
    } else if (isVideo) {
      // SERVER-SIDE VIDEO COMPRESSION (ffmpeg.wasm)
      // Note: In a true serverless environment, memory is highly constrained.
      // We enforce a strict size limit before attempting WASM transcoding.
      if (file.size > 20 * 1024 * 1024) {
        return NextResponse.json({ error: 'Video file too large. Max 20MB for WASM processing.' }, { status: 413 });
      }

      const ffmpeg = new FFmpeg();
      await ffmpeg.load();

      const inputName = `input_${Date.now()}`;
      const outputName = `output_${Date.now()}.mp4`;

      // Write file to WASM memory
      await ffmpeg.writeFile(inputName, await fetchFile(file));

      // Execute FFMPEG to transcode to fast-start H264 MP4 with heavy compression
      await ffmpeg.exec([
        '-i', inputName,
        '-vf', 'scale=-2:720', // Downscale to 720p height
        '-c:v', 'libx264',
        '-preset', 'ultrafast',
        '-crf', '28', // Heavy compression
        '-c:a', 'aac',
        '-b:a', '128k',
        '-movflags', '+faststart',
        outputName
      ]);

      const data = await ffmpeg.readFile(outputName);
      processedBuffer = Buffer.from(data as Uint8Array);
      contentType = 'video/mp4';
      fileExtension = 'mp4';
    } else {
      return NextResponse.json({ error: 'Unsupported file type' }, { status: 415 });
    }

    // Upload to Supabase Storage
    const fileName = `${user.id}/${Date.now()}_optimized.${fileExtension}`;
    const { error: uploadError } = await supabase.storage
      .from('kareet-media')
      .upload(fileName, processedBuffer, {
        contentType,
        cacheControl: '31536000',
        upsert: false
      });

    if (uploadError) {
      console.error('Supabase upload error:', uploadError);
      return NextResponse.json({ error: 'Failed to upload to storage' }, { status: 500 });
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('kareet-media')
      .getPublicUrl(fileName);

    return NextResponse.json({ url: publicUrl, type: contentType });

  } catch (error) {
    console.error('Media processing error:', error);
    return NextResponse.json({ error: 'Internal server error during media processing' }, { status: 500 });
  }
}
