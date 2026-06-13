
'use client';

import React, { useState, useEffect } from 'react';

export default function CustomCursor() {
  const [isTouch, setIsTouch] = useState(true); // Default true = safe for SSR
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Detect if device uses a coarse pointer 
    const checkTouch = window.matchMedia('(pointer: coarse)').matches;
    setIsTouch(checkTouch);

    // Exit early — let native interactions handle touch devices
    if (checkTouch) return;

    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable =
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') !== null ||
        target.closest('button') !== null;
        
      setIsHovering(isClickable);
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Prevent invisible div rendering on touch devices
  if (isTouch) return null;

  return (
    <div
      className="custom-pointer"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: isHovering ? '18px' : '12px', /* Scales up to 18px on hover  */
        height: isHovering ? '18px' : '12px',
        backgroundColor: 'var(--color-primary)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 'var(--z-cursor, 500)',
        transform: `translate3d(calc(${position.x}px - 50%), calc(${position.y}px - 50%), 0)`,
        transition: 'transform 0.1s var(--ease-embassy), width 0.3s var(--ease-heritage), height 0.3s var(--ease-heritage)', /* 0.1s lag creates trailing effect  */
      }}
    />
  );
}