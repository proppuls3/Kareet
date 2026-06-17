/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/utils/imageCompressor.ts
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

export interface UploadedMedia {
  url: string;
  type: string;
}

export async function uploadAndCompressMedia(file: File): Promise<UploadedMedia> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('/api/media/upload', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to upload and compress media');
  }

  return await response.json();
}
