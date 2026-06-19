'use client';

import { useState } from 'react';
import { Cpu, AlertCircle } from 'lucide-react';

interface MediaSystemProps {
  src: string;
  alt?: string;
  className?: string;
  type?: 'image' | 'video' | 'youtube' | 'auto';
  title?: string;
}

export default function MediaSystem({
  src,
  alt = '',
  className = '',
  type = 'auto',
  title = '',
}: MediaSystemProps) {
  const [prevSrc, setPrevSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  // Sync state during render when src changes (React recommendation)
  if (src !== prevSrc) {
    setPrevSrc(src);
    setHasError(false);
  }

  const handleError = () => {
    setHasError(true);
  };

  const getYoutubeEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      const videoId = match[2];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=1&rel=0`;
    }
    return null;
  };

  // Compute detected type during render
  let detectedType: 'image' | 'video' | 'youtube' = 'image';
  if (src) {
    if (type !== 'auto') {
      detectedType = type as 'image' | 'video' | 'youtube';
    } else {
      const isYoutube = src.includes('youtube.com') || src.includes('youtu.be');
      const isVideo = src.endsWith('.mp4') || src.endsWith('.webm') || src.endsWith('.ogg');
      if (isYoutube) {
        detectedType = 'youtube';
      } else if (isVideo) {
        detectedType = 'video';
      } else {
        detectedType = 'image';
      }
    }
  }

  if (hasError || !src) {
    const filename = src ? src.split('/').pop() : 'unspecified_asset';
    return (
      <div className={`relative flex flex-col items-center justify-center bg-zinc-950/80 border border-white/5 rounded-2xl overflow-hidden p-6 text-center select-none min-h-[220px] ${className}`}>
        {/* Futuristic Technical Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-green-500/0 via-green-500/2 to-green-500/0 pointer-events-none" />
        
        {/* Ambient Ring */}
        <div className="w-12 h-12 rounded-full border border-green-500/20 flex items-center justify-center mb-4 relative">
          <Cpu className="text-green-400 w-5 h-5 animate-pulse" />
          <div className="absolute inset-0 rounded-full border border-green-500/10 scale-125 animate-ping opacity-30" />
        </div>

        {/* Content */}
        <span className="font-mono text-[10px] tracking-[0.25em] text-green-400/70 uppercase mb-1">
          System Layer Unresolved
        </span>
        <h4 className="font-display text-sm font-semibold text-white/90 uppercase tracking-wider mb-2">
          {title || alt || 'Hardware Media Asset'}
        </h4>
        <div className="font-mono text-[9px] text-gray-500 bg-zinc-900 border border-white/5 px-2.5 py-1 rounded-md max-w-[90%] truncate">
          URI: {filename}
        </div>
        <div className="mt-4 flex items-center gap-1.5 text-[9px] text-gray-400 font-sans tracking-widest uppercase">
          <AlertCircle size={10} className="text-amber-500" />
          <span>Placeholder Active (Upload pending)</span>
        </div>
      </div>
    );
  }

  if (detectedType === 'youtube') {
    const embedUrl = getYoutubeEmbedUrl(src);
    if (!embedUrl) {
      return (
        <div className={`flex items-center justify-center bg-zinc-950 text-amber-500 text-xs ${className}`}>
          Invalid YouTube URL
        </div>
      );
    }
    return (
      <div className={`relative overflow-hidden w-full h-full aspect-video rounded-2xl ${className}`}>
        <iframe
          src={embedUrl}
          title={alt || 'Demo Video'}
          className="absolute inset-0 w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (detectedType === 'video') {
    return (
      <div className={`relative overflow-hidden rounded-2xl w-full h-full ${className}`}>
        <video
          src={src}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          onError={handleError}
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`w-full h-full object-cover ${className}`}
      onError={handleError}
    />
  );
}
