// EMBASSY CATERING — src/components/ui/EmberParticles.tsx — Optimized June 8, 2026
'use client';

import React, { useRef, useEffect } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  opacityBase: number;
  opacityPhase: number;
  speedY: number;
  swayX: number;
  swayPhase: number;
  life: number;
  maxLife: number;
  color: string; // Dynamic assignment of brand-approved colors
}

export default function EmberParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Respect user accessibility preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Performance adaptation: less particles on mobile
    const isMobile = window.innerWidth < 768;
    const PARTICLE_COUNT = isMobile ? 12 : 28;

    // Strict Brand Chromatic Identity
    const BRAND_RED = '177, 18, 38';   // #B11226
    const BRAND_WHITE = '255, 255, 255'; // #FFFFFF

    function resize() {
      if (!canvas) return;
      // Use devicePixelRatio for crisp rendering on retina displays
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx?.scale(dpr, dpr);
    }
    
    resize();
    window.addEventListener('resize', resize);

    function spawnParticle(initialY?: number): Particle {
      const maxLife = 280 + Math.random() * 420;
      
      // 80% red embers, 20% white/ivory ash for depth
      const colorRGB = Math.random() > 0.8 ? BRAND_WHITE : BRAND_RED;

      return {
        x: Math.random() * (canvas?.offsetWidth ?? 400),
        y: initialY ?? (canvas?.offsetHeight ?? 800) + Math.random() * 60,
        size: 0.5 + Math.random() * 1.5,
        opacityBase: 0.08 + Math.random() * 0.22,
        opacity: 0,
        opacityPhase: Math.random() * Math.PI * 2,
        speedY: 0.12 + Math.random() * 0.22,
        swayX: 0.18 + Math.random() * 0.32,
        swayPhase: Math.random() * Math.PI * 2,
        life: 0,
        maxLife,
        color: colorRGB,
      };
    }

    // Initialize the particle array across the full vertical space
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, (_, i) =>
      spawnParticle((canvas.offsetHeight ?? 800) * (i / PARTICLE_COUNT))
    );

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      particlesRef.current = particlesRef.current.map((p) => {
        p.life++;
        p.y -= p.speedY;
        p.x += Math.sin(p.swayPhase + p.life * 0.018) * p.swayX;
        
        // Shimmer effect via sine wave
        p.opacity = p.opacityBase * (0.6 + 0.4 * Math.sin(p.opacityPhase + p.life * 0.045));

        // Respawn if out of bounds (top) or exceeded lifespan
        if (p.y < -10 || p.life >= p.maxLife) {
          return spawnParticle();
        }

        // Render particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.opacity.toFixed(3)})`;
        ctx.fill();

        return p;
      });

      animRef.current = requestAnimationFrame(draw);
    }

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      } as React.CSSProperties}
    />
  );
}