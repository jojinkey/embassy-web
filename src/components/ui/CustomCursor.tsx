'use client';

import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Mouse move hone par position update karega
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', moveCursor);

    // Cleanup listener on unmount
    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  return (
    <div 
      className="custom-pointer" 
      style={{ 
        left: `${position.x}px`, 
        top: `${position.y}px` 
      }} 
    />
  );
}