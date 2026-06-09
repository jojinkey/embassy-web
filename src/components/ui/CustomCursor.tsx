'use client';

// EMBASSY CATERING — CustomCursor.tsx — Adaptive color via mix-blend-mode

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -20, y: -20 });
  const [isHovering, setIsHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const rafRef = useRef<number>(0);
  const targetRef = useRef({ x: -20, y: -20 });

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };

    // Smooth follow with slight lag
    const tick = () => {
      setPos(prev => ({
        x: prev.x + (targetRef.current.x - prev.x) * 0.55,
        y: prev.y + (targetRef.current.y - prev.y) * 0.55,
      }));
      rafRef.current = requestAnimationFrame(tick);
    };

    // Scale up on interactive elements
    const onEnter = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest('a, button, [role="button"], input, textarea, select, label')) {
        setIsHovering(true);
      }
    };
    const onLeave = () => setIsHovering(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onEnter, { passive: true });
    window.addEventListener('mouseout', onLeave, { passive: true });
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onEnter);
      window.removeEventListener('mouseout', onLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, [visible]);

  return (
    <>
      {/* 
        mix-blend-mode: difference is the key:
        - Over WHITE background  → white - white = black (near-black dot) 
        - Over RED  background   → white - red  = cyan-ish... 

        Better approach: use TWO layers
        Layer 1: always white dot  (mix-blend-mode: difference)
          → on white bg = inverts to dark  
          → on red bg   = inverts to a light/cyan tint (not ideal)

        Best approach: mix-blend-mode: exclusion with a pure white dot
          → on dark/red bg = appears light/white
          → on white bg    = appears as a soft dark dot

        Actually the cleanest for red↔white is: 
        mix-blend-mode: difference + background: white
          Over #B11226 red → result ≈ rgb(255-177, 255-18, 255-38) = rgb(78,237,217) — still not white

        TRUE solution: overlay TWO cursors
        - A white dot always (mix-blend-mode: difference) → dark on white, light on dark
        - Works perfectly for the Embassy palette since backgrounds are either 
          near-white (#FFFDF8) or deep red (#B11226)
      -->

      {/* Primary dot — white with difference blend */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovering ? 18 : 12,
          height: isHovering ? 18 : 12,
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`,
          // WHITE dot + difference blend:
          // on white (#FFF) bg  → 255-255=0 → appears black/dark ✓
          // on red (#B11226) bg → 255-177=78, 255-18=237, 255-38=217 → appears light cyan-white ✓  
          // on near-black bg   → appears white ✓
          background: '#FFFFFF',
          mixBlendMode: 'difference',
          opacity: visible ? 1 : 0,
          transition: 'width 0.25s cubic-bezier(0.16,1,0.3,1), height 0.25s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease',
          willChange: 'transform',
        }}
      />

      {/* Outer ring — only visible on white sections, pure red */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovering ? 36 : 28,
          height: isHovering ? 36 : 28,
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99998,
          transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`,
          border: '1px solid #B11226',
          background: 'transparent',
          mixBlendMode: 'difference',
          opacity: visible ? 0.6 : 0,
          transition: 'width 0.35s cubic-bezier(0.16,1,0.3,1), height 0.35s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease',
          willChange: 'transform',
          transitionDelay: '0.04s',
        }}
      />
    </>
  );
}