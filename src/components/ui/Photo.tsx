'use client';

import { useState } from 'react';

interface PhotoProps extends React.ComponentProps<'img'> {
  src: string;
  alt: string;
  fallback?: string;
}

// Members paste their own image links, so a broken link shows a fallback photo.
export function Photo({ src, alt, fallback = '/images/winter-drive.jpg', ...props }: PhotoProps) {
  const [brokenSrc, setBrokenSrc] = useState('');
  return (
    <img
      {...props}
      src={!src || src === brokenSrc ? fallback : src}
      alt={alt}
      onError={() => setBrokenSrc(src)}
    />
  );
}

export function Avatar({ src, name, className }: { src: string; name: string; className: string }) {
  return (
    <Photo src={src} alt={name} fallback="/avatar.svg" className={`${className} object-cover`} />
  );
}
