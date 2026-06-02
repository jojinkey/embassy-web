// ============================================================
// src/components/Homepage/Moment04Scale.tsx
// Moment 04 — THE SCALE: Four statistics, reverently.
// ============================================================
'use client';

import React, { useRef, useEffect } from 'react';

const STATS = [
  { number: 1948, suffix: '',   label: 'Founded',    decimals: 0 },
  { number: 75,   suffix: '+',  label: 'Years',      decimals: 0 },
  { number: 10,   suffix: 'M+', label: 'Guests',     decimals: 0 },
  { number: 5000, suffix: '',   label: 'Per Event',  decimals: 0 },
];

export default function Moment04Scale() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const triggered = useRef(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    statsRef.current.forEach((el, i) => {
      if (!el) return;
      if (!reduceMotion) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `
          opacity 1.0s cubic-bezier(0.6,0,0.4,1) ${0.4 * i}s,
          transform 1.0s cubic-bezier(0.25,0.46,0.45,0.94) ${0.4 * i}s
        `;
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered.current) {
            triggered.current = true;

            statsRef.current.forEach((el, i) => {
              if (!el) return;
              setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                // Count-up animation
                const numEl = el.querySelector('.stat-number') as HTMLElement;
                const stat = STATS[i];
                if (numEl && !reduceMotion) {
                  animateCount(numEl, stat.number, stat.suffix, 2800);
                }
              }, 400 * i);
            });
          }
        });
      },
      { threshold: 0.30 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="moment-04-scale"
      ref={sectionRef}
      aria-label="The Embassy by numbers"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: 'var(--obsidian)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Atmospheric breathe — slower */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 50%,
            rgba(139,26,26,0.12) 0%,
            rgba(139,26,26,0.04) 40%,
            transparent 70%
          )`,
          animation: 'bgBreatheSlow 18s cubic-bezier(0.6,0,0.4,1) infinite',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 1200,
          width: '100%',
          padding: '12vh var(--space-3xl)',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 'var(--space-3xl)',
          textAlign: 'center',
        }}
      >
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            ref={el => { statsRef.current[i] = el; }}
            style={{ opacity: 0 }}
          >
            {/* Number */}
            <div
              className="stat-number"
              data-target={stat.number}
              data-suffix={stat.suffix}
              aria-label={`${stat.number}${stat.suffix} ${stat.label}`}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: 'clamp(64px, 8vw, 128px)',
                color: 'var(--estate-gold)',
                lineHeight: 1,
              }}
            >
              {stat.number === 10 ? `10${stat.suffix}` : `${stat.number}${stat.suffix}`}
            </div>

            {/* Label */}
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: 11,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'rgba(250,247,242,0.55)',
                marginTop: 24,
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          #moment-04-scale > div > div {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}

function animateCount(
  el: HTMLElement,
  target: number,
  suffix: string,
  duration: number
) {
  const start = performance.now();
  const startVal = 0;

  const tick = (now: number) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutExpo
    const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(startVal + (target - startVal) * ease);

    if (target === 10) {
      el.textContent = `10${suffix}`;
    } else {
      el.textContent = `${current}${suffix}`;
    }

    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}