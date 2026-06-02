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
}

/**
 * EmberParticles — Canvas-driven gold particle system.
 * 28 particles, sizes 0.5–2px, gold at opacity 0.08–0.30.
 * Drifting upward with sinusoidal sway and shimmer.
 * Each particle respawns at bottom when it exits or exceeds lifespan.
 *
 * Phase 0 spec: [ANIM_EMBER-PARTICLES_canvas_30-particles_continuous]
 */
export default function EmberParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const PARTICLE_COUNT = 28;
    const GOLD_R = 201, GOLD_G = 168, GOLD_B = 76;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function spawnParticle(initialY?: number): Particle {
      const maxLife = 280 + Math.random() * 420; // 280–700 frames
      return {
        x: Math.random() * (canvas?.width ?? 400),
        y: initialY ?? (canvas?.height ?? 800) + Math.random() * 60,
        size: 0.5 + Math.random() * 1.5,       // 0.5–2px
        opacityBase: 0.08 + Math.random() * 0.22, // 0.08–0.30
        opacity: 0,
        opacityPhase: Math.random() * Math.PI * 2,
        speedY: 0.12 + Math.random() * 0.22,    // 0.12–0.34 px/frame upward
        swayX: 0.18 + Math.random() * 0.32,
        swayPhase: Math.random() * Math.PI * 2,
        life: 0,
        maxLife,
      };
    }

    // Initialise particles scattered across the full height
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, (_, i) =>
      spawnParticle(
        (canvas.height ?? 800) * (i / PARTICLE_COUNT)
      )
    );

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current = particlesRef.current.map((p) => {
        p.life++;
        p.y -= p.speedY;
        p.x += Math.sin(p.swayPhase + p.life * 0.018) * p.swayX;
        // Shimmer via sin wave
        p.opacity =
          p.opacityBase * (0.6 + 0.4 * Math.sin(p.opacityPhase + p.life * 0.045));

        // Respawn if out of bounds or exceeded lifespan
        if (p.y < -10 || p.life >= p.maxLife) {
          return spawnParticle();
        }

        // Draw
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${GOLD_R},${GOLD_G},${GOLD_B},${p.opacity.toFixed(3)})`;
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
      }}
    />
  );
}