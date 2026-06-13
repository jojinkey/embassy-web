// EMBASSY CATERING — src/components/providers/LenisInit.tsx — Optimized 2026-06-13
'use client';

import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

export default function LenisInit({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Detect if device uses a coarse pointer (touch device)
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    
    // Exit early — let native momentum scroll handle touch devices
    if (isTouch) return;

    // Initialize Lenis strictly for non-touch environments
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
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