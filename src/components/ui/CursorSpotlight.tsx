'use client';

import { useEffect, useRef } from 'react';

/**
 * CursorSpotlight — 460px radial glow (#8B1A1A at 0.09 opacity)
 * follows cursor with 0.7s eased lag.
 * [ANIM_CURSOR-SPOTLIGHT_follows-mouse_0.7s-lag]
 *
 * "The lag is critical — instant follow feels cheap.
 *  The trail creates the impression that the brand
 *  acknowledges the visitor." — Phase 1 spec
 */
export default function CursorSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -460, y: -460 });
  const currentRef = useRef({ x: -460, y: -460 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return; // touch devices

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Lerp factor — 0.7s lag approximation
    // Lower = more lag (0.04 ≈ very slow), higher = less lag
    const LERP = 0.05;

    const tick = () => {
      const cx = currentRef.current.x;
      const cy = currentRef.current.y;
      const tx = mouseRef.current.x;
      const ty = mouseRef.current.y;

      currentRef.current.x = cx + (tx - cx) * LERP;
      currentRef.current.y = cy + (ty - cy) * LERP;

      if (spotRef.current) {
        spotRef.current.style.transform = `translate(${currentRef.current.x}px, ${currentRef.current.y}px) translate(-50%, -50%)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 460,
        height: 460,
        pointerEvents: 'none',
        zIndex: 'var(--z-cursor)' as any,
        background: `radial-gradient(
          circle,
          rgba(139,26,26,0.09) 0%,
          transparent 65%
        )`,
        transform: 'translate(-460px, -460px)',
        willChange: 'transform',
        borderRadius: '50%',
      }}
    />
  );
}