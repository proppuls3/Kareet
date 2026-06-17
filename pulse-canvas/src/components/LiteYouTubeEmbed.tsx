/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/components/LiteYouTubeEmbed.tsx
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface LiteYouTubeEmbedProps {
  videoId: string;
  title: string;
}

export default function LiteYouTubeEmbed({ videoId, title }: LiteYouTubeEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // The high-res thumbnail provided by YouTube
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <div 
      className="relative w-full aspect-video bg-gray-900 rounded-lg overflow-hidden cursor-pointer group"
      onClick={() => setIsLoaded(true)}
    >
      {!isLoaded ? (
        <>
          {/* Static Image Facade */}
          <Image 
            src={thumbnailUrl} 
            alt={title}
            fill
            className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            unoptimized // Since this is external, or we can use next/image optimization if configured
          />
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </>
      ) : (
        /* Heavy Iframe loads only on click */
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        ></iframe>
      )}
    </div>
  );
}
