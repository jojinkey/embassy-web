// EMBASSY CATERING — src/components/providers/LenisInit.tsx — Optimized June 15, 2026
'use client';

import React, { useEffect } from 'react';

type LenisInitProps = {
  children?: React.ReactNode; // FIXED: Marked as optional with '?' to prevent strict production build crashes
};

export default function LenisInit({ children }: LenisInitProps) {
  useEffect(() => {
    // Smooth scrolling orchestration logic
    if (typeof window === 'undefined') return;

    // Respect accessibility constraints — return early on mobile or reduced motion constraints
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isMobile || reduceMotion) return;

    // Grab the global instance of Lenis injected via your layout scripts safely
    const WindowWithLenis = window as any;
    if (!WindowWithLenis.Lenis) return;

    const lenis = new WindowWithLenis.Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth custom luxury feel curve
      direction: 'vertical',
      gestureDirection: 'vertical',
      smoothWaveform: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}