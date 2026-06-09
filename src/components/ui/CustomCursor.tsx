// EMBASSY CATERING — src/components/ui/CustomCursor.tsx — Optimized June 8, 2026
'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(true); // Default true to prevent flash on mobile

  useEffect(() => {
    // 1. Detect touch devices
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(isCoarse);

    // If mobile/touch, completely kill the event listeners and unmount
    if (isCoarse) return;

    let mouseX = 0;
    let mouseY = 0;
    let isHovering = false;

    // 2. High-performance DOM manipulation (Bypasses React render cycle)
    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (cursorRef.current) {
        // We use transform for hardware acceleration instead of top/left
        // 12px default -> 18px on hover = scale(1.5)
        const scale = isHovering ? 'scale(1.5)' : 'scale(1)';
        cursorRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) ${scale}`;
      }
    };

    // 3. Interactive State Detection
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Detect if the user is hovering over anything clickable
      const isClickable = target.closest('a, button, input, select, textarea, [class*="btn"], [class*="Button"]');
      
      if (isClickable) {
        isHovering = true;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) scale(1.5)`;
        }
      }
    };

    const onMouseOut = () => {
      isHovering = false;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) scale(1)`;
      }
    };

    // Use passive listeners for better scroll/interaction performance
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
    };
  }, []);

  // Return nothing on touch devices to save resources
  if (isTouchDevice) return null;

  return (
    <div
      ref={cursorRef}
      className="custom-pointer"
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '12px',
        height: '12px',
        backgroundColor: 'var(--color-primary)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 500, // var(--z-cursor)
        // The 0.1s transition specifically on transform creates the required "lag" effect
        transition: 'transform 0.1s var(--ease-embassy)',
        willChange: 'transform',
      } as React.CSSProperties}
    />
  );
}