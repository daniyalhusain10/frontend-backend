// components/AnimatedImage.js
"use client";
import { useRef } from 'react';
import { useAnimate } from '@/context/AnimationContext';

const AnimatedImage = ({ src, alt, className }) => {
  const imgRef = useRef(null);
  const { imageLoader } = useAnimate();

  return (
    <div className={`overflow-hidden bg-gray-100 ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="w-full h-full object-cover opacity-0" // Start with opacity 0
        onLoad={() => imageLoader(imgRef.current)} // Trigger animation on load
      />
    </div>
  );
};

export default AnimatedImage;