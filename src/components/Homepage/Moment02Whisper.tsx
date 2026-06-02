'use client';

import React, { useRef, useEffect } from 'react';

export default function Moment02Whisper() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const triggered = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (imageWrapRef.current) {
      imageWrapRef.current.style.clipPath = 'inset(100% 0% 0% 0%)';
      imageWrapRef.current.style.transition = `clip-path 1.8s cubic-bezier(0.16,1,0.3,1)`;
    }

    if (textRef.current) {
      textRef.current.style.opacity = '0';
      textRef.current.style.transform = 'translateY(24px)';
      textRef.current.style.transition = `opacity 1.2s ease 0.3s, transform 1.2s ease 0.3s`;
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered.current) {
            triggered.current = true;
            if (imageWrapRef.current) imageWrapRef.current.style.clipPath = 'inset(0% 0% 0% 0%)';
            if (textRef.current) {
              textRef.current.style.opacity = '1';
              textRef.current.style.transform = 'translateY(0)';
            }
          }
        });
      },
      { threshold: 0.35 }
    );

    if (sectionRef.current) observerRef.current.observe(sectionRef.current);
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section
      id="moment-02-whisper"
      ref={sectionRef}
      className="section-white-red"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '40% 60%', gap: 'var(--space-3xl)', alignItems: 'center' }}>
        <div ref={textRef} style={{ opacity: 0 }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontStyle: 'italic',
              fontSize: 'clamp(40px, 5vw, 80px)',
              color: 'var(--color-red-premium)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            Since 1948.
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: 'clamp(18px, 1.5vw, 24px)',
              color: 'var(--color-red-deep)',
              lineHeight: 1.5,
              marginTop: 40,
            }}
          >
            Delhi's first luxury caterer.
          </p>
        </div>

        <div
          ref={imageWrapRef}
          style={{
            clipPath: 'inset(100% 0% 0% 0%)',
            maxHeight: '80vh',
            overflow: 'hidden',
            border: '1px solid rgba(163,0,0,0.18)',
            boxShadow: 'var(--shadow-red)',
          }}
        >
          <img
            src="/assets/legacy-hero.webp"
            alt="Connaught Place circa 1948"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              maxHeight: '80vh',
              filter: 'sepia(0.15) contrast(1.08)',
            }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}