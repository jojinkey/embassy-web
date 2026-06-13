// EMBASSY CATERING — src/components/Homepage/Moment04scale.tsx — Optimized 2026-06-13
'use client';

import React, { useRef, useEffect } from 'react';

// Strict adherence to the Phase 0 approved metrics
const STATS = [
  { number: 75, suffix: '+', label: 'Years' },
  { number: 10, suffix: 'M+', label: 'Guests Served' },
  { number: 50000, suffix: '+', label: 'Events' },
];

export default function Moment04Scale() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const triggered = useRef(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Initial State Preparation
    statsRef.current.forEach((el, i) => {
      if (!el) return;
      if (!reduceMotion) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)'; // Explicit 30px offset per brief
        // Enforce 0ms, 200ms, 400ms stagger using tokenized easing
        el.style.transition = `
          opacity 1.5s var(--ease-embassy) ${i * 0.2}s,
          transform 1.5s var(--ease-embassy) ${i * 0.2}s
        `;
      }
    });

    // 2. Cinematic Intersection Reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered.current) {
            triggered.current = true; // One-shot execution
            
            statsRef.current.forEach((el, i) => {
              if (!el) return;
              
              // Trigger structural reveal
              requestAnimationFrame(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
              });

              // Trigger numerical count up with slight delay to sync with physical reveal
              setTimeout(() => {
                const numEl = el.querySelector('.stat-number') as HTMLElement;
                const stat = STATS[i];
                if (numEl && !reduceMotion) {
                  animateCount(numEl, stat.number, stat.suffix, 2400); // 2.4s count duration
                } else if (numEl && reduceMotion) {
                  // Fallback for accessibility
                  numEl.textContent = `${stat.number.toLocaleString('en-US')}${stat.suffix}`;
                }
              }, (i * 200) + 100); 
            });
          }
        });
      },
      { threshold: 0.35 } // Fire when 35% visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        id="moment-04-scale"
        ref={sectionRef}
        className="section section-white-red"
        aria-label="The Embassy by numbers"
        style={{
          minHeight: '100svh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        } as React.CSSProperties}
      >
        <div className="scale-grid">
          {STATS.map((stat, i) => (
            <div 
              key={stat.label} 
              ref={el => { statsRef.current[i] = el; }} 
              className="stat-card"
              style={{ 
                opacity: 0, 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center' 
              } as React.CSSProperties}
            >
              {/* THE GIANT NUMBER */}
              <div
                className="stat-number type-stat"
                aria-label={`${stat.number}${stat.suffix}`}
                style={{
                  color: 'var(--color-primary)',
                  marginBottom: 'var(--space-md)',
                } as React.CSSProperties}
              >
                {/* Pre-fill with 0 for the animation baseline */}
                0{stat.suffix}
              </div>

              {/* DECORATIVE RULE */}
              <div 
                aria-hidden="true"
                style={{
                  width: '40px',
                  height: '1px',
                  background: 'var(--color-primary)',
                  opacity: 0.22,
                  marginBottom: 'var(--space-md)',
                } as React.CSSProperties}
              />

              {/* EYEBROW LABEL */}
              <div
                className="type-eyebrow"
                style={{
                  color: 'var(--color-primary)',
                  opacity: 0.85,
                } as React.CSSProperties}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REACT-SAFE STYLESHEET (Handles 3-column / 1-column layout) */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .scale-grid {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: var(--space-4xl);
              width: 100%;
              max-width: var(--container-max);
              padding: 0 var(--space-3xl);
              margin: 0 auto;
              text-align: center;
            }

            @media (max-width: 768px) {
              #moment-04-scale {
                min-height: auto !important;
                padding: var(--space-5xl) var(--space-lg) !important;
              }
            }

            @media (max-width: 600px) {
              .scale-grid {
                grid-template-columns: 1fr !important;
                gap: var(--space-4xl);
              }
              
              .stat-card {
                padding: var(--space-2xl) 0;
                border-bottom: 1px solid rgba(26,26,26,0.1);
              }
              
              .stat-card:last-child {
                border-bottom: none;
              }
            }
          `,
        }}
      />
    </>
  );
}

/**
 * Performant numerical counter with hardware-synced RAF tick
 * Handles thousands separators for premium data display
 */
function animateCount(el: HTMLElement, target: number, suffix: string, duration: number) {
  const start = performance.now();
  
  const tick = (now: number) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    
    // Custom exponential easing for a dramatic slow-down at the end
    const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(target * ease);
    
    // Ensure large numbers (like 50000) are formatted beautifully (50,000)
    const formattedNum = current.toLocaleString('en-US');
    
    el.textContent = `${formattedNum}${suffix}`;
    
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      // Force exact target on completion to prevent rounding anomalies
      el.textContent = `${target.toLocaleString('en-US')}${suffix}`;
    }
  };
  
  requestAnimationFrame(tick);
}