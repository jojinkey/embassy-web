'use client';

import { useEffect } from 'react';

/**
 * LenisInit — Initialises Lenis smooth scroll + GSAP custom eases.
 * Must be loaded once at root level.
 * Respects prefers-reduced-motion.
 *
 * Phase 0 configuration:
 *   duration: 1.4
 *   easing: 1 - 2^(-10t)
 *   smoothWheel: true
 *   wheelMultiplier: 0.85
 *   touchMultiplier: 1.6
 */
export default function LenisInit() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Wait for external scripts to load
    const initLenis = () => {
      const win = window as any;
      const Lenis = win.Lenis;
      const gsap = win.gsap;
      const ScrollTrigger = win.ScrollTrigger;
      const CustomEase = win.CustomEase;

      if (!Lenis || !gsap) {
        setTimeout(initLenis, 100);
        return;
      }

      // ── Lenis smooth scroll ──
      const lenis = new Lenis({
        duration: 1.4,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.85,
        touchMultiplier: 1.6,
      });

      if (ScrollTrigger) {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time: number) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
      }

      // ── GSAP Custom Eases (Phase 0 — 3 curves only) ──
      if (CustomEase) {
        CustomEase.create('embassyReveal',  'M0,0 C0.16,1 0.3,1 1,1');
        CustomEase.create('heritageSlide',  'M0,0 C0.25,0.46 0.45,0.94 1,1');
        CustomEase.create('ceremonialFade', 'M0,0 C0.6,0 0.4,1 1,1');
      }

      // Cleanup on unmount
      return () => {
        lenis.destroy();
        if (ScrollTrigger) gsap.ticker.remove(ScrollTrigger.update);
      };
    };

    const cleanup = initLenis();
    return () => { if (cleanup) cleanup(); };
  }, []);

  return null;
}