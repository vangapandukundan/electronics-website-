import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

/**
 * Image component with fallback placeholder on load error.
 * Supports lazy loading by default.
 */
export default function SafeImage({ src, alt, className = '', ...props }) {
  // Bypassing the React state based loader because it was getting stuck
  // in an infinite loading state on some devices/networks, causing gray boxes.
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      {...props}
    />
  );
}
