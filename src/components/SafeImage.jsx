import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fallbackText = 'Photo unavailable',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-ivory-200/80 text-ink-muted rounded-sm p-6 text-center ${className}`}
      >
        <ImageOff className="w-6 h-6 opacity-50" />
        <span className="font-hand text-base">{fallbackText}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-ivory-200/60 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
        className={`w-full h-full object-contain select-none ${imgClassName}`}
      />
    </div>
  );
}
