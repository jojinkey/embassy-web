'use client';

import React, { useRef, useEffect } from 'react';
import ScriptEyebrow from '../primitives/ScriptEyebrow';

/**
 * Moment 02 — THE WHISPER (Legacy Tease)
 * One photograph. One date. Monastic restraint.
 * [ANIM_CLIP-REVEAL-UP_1.8s_embassyReveal_on-scroll-65%]
 */
export default function Moment02Whisper() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const triggered = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Set initial state
    if (imageWrapRef.current) {
      imageWrapRef.current.style.clipPath = 'inset(100% 0% 0% 0%)';
      imageWrapRef.current.style.transition = `clip-path 1.8s cubic-bezier(0.16,1,0.3,1)`;
    }
    if (textRef.current) {
      textRef.current.style.opacity = '0';
      textRef.current.style.transform = 'translateY(24px)';
      textRef.current.style.transition = `
        opacity 1.2s cubic-bezier(0.25,0.46,0.45,0.94) 0.3s,
        transform 1.2s cubic-bezier(0.25,0.46,0.45,0.94) 0.3s
      `;
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered.current) {
            triggered.current = true;
            // Trigger clip reveal
            if (imageWrapRef.current) {
              imageWrapRef.current.style.clipPath = 'inset(0% 0% 0% 0%)';
            }
            if (textRef.current) {
              textRef.current.style.opacity = '1';
              textRef.current.style.transform = 'translateY(0)';
            }
          }
        });
      },
      { threshold: 0.35 } // ~65% viewport
    );

    if (sectionRef.current) {
      observerRef.current.observe(sectionRef.current);
    }

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section
      id="moment-02-whisper"
      ref={sectionRef}
      aria-label="Legacy since 1948 — The Whisper"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: 'var(--obsidian)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <div
        className="container"
        style={{
          display: 'grid',
          gridTemplateColumns: '40% 60%',
          gap: 'var(--space-3xl)',
          alignItems: 'center',
          padding: 'var(--space-6xl) var(--space-3xl)',
        }}
      >
        {/* ── LEFT: Text ── */}
        <div ref={textRef} style={{ opacity: 0 }}>
          <ScriptEyebrow text="Since 1948." />

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontStyle: 'italic',
              fontSize: 'clamp(48px, 6vw, 96px)',
              color: 'var(--ivory-parchment)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              marginTop: 32,
              /* Screen readers use this */
            }}
          >
            Since 1948.
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: 'clamp(20px, 1.8vw, 28px)',
              color: '#D4C4A8',
              lineHeight: 1.5,
              marginTop: 80,
              maxWidth: 360,
            }}
          >
            Delhi's first luxury caterer.
          </p>

          {/* No CTA. The viewer must scroll on. */}
        </div>

        {/* ── RIGHT: Archival Image ── */}
        <div
          ref={imageWrapRef}
          style={{
            clipPath: 'inset(100% 0% 0% 0%)',
            willChange: 'clip-path',
            maxHeight: '80vh',
            overflow: 'hidden',
          }}
        >
          {/* TODO: ASSET — [IMG_LEGACY-HERO_1600x2000_portrait_archival-treatment] */}
          <img
            src="/assets/legacy-hero.webp"
            alt="Connaught Place circa 1948 — birthplace of The Embassy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              maxHeight: '80vh',
              filter: 'sepia(0.4) contrast(1.05)',
            }}
            loading="lazy"
          />
        </div>
      </div>

      {/* ── Responsive ── */}
      <style jsx>{`
        @media (max-width: 768px) {
          #moment-02-whisper > .container {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}