'use client';

import React, { useRef, useEffect } from 'react';
import ScriptEyebrow from '../primitives/ScriptEyebrow';

export default function Moment06Invitation() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const heritageEase = 'cubic-bezier(0.25,0.46,0.45,0.94)';
    const elements = contentRef.current?.querySelectorAll('.invitation-el');

    elements?.forEach((el, i) => {
      const htmlEl = el as HTMLElement;

      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(20px)';
      htmlEl.style.transition = `
        opacity 1s ${heritageEase} ${0.25 * i}s,
        transform 1s ${heritageEase} ${0.25 * i}s
      `;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered.current) {
            triggered.current = true;

            elements?.forEach((el) => {
              const htmlEl = el as HTMLElement;
              htmlEl.style.opacity = '1';
              htmlEl.style.transform = 'translateY(0)';
            });
          }
        });
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="moment-06-invitation"
      ref={sectionRef}
      className="section-white-red"
      aria-label="Reserve your date — The Embassy Catering"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',

        background:
          'linear-gradient(180deg, #ffffff 0%, #fff7f7 40%, #ffffff 100%)',
      }}
    >
      {/* Premium Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, rgba(163,0,0,0.08), transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 760,
          textAlign: 'center',
          padding: '0 var(--space-lg)',
        }}
      >
        
        {/* Heading */}
        <h2
          className="invitation-el"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(48px, 6vw, 92px)',
            color: 'var(--color-red-premium)',
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
            marginTop: 34,

            textShadow:
              '0 10px 40px rgba(163,0,0,0.10)',
          }}
        >
          Reserve Your Date.
        </h2>

        {/* Paragraph */}
        <p
          className="invitation-el"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            fontSize: 18,
            lineHeight: 1.8,
            color: 'var(--color-red-deep)',
            maxWidth: 620,
            margin: '28px auto 0',

            letterSpacing: '0.01em',
          }}
        >
          Embassy books fourteen to eighteen months ahead for premium dates.
          Yours deserves the consideration.
        </p>

        {/* Button */}
        <div
          className="invitation-el"
          style={{
            marginTop: 56,
          }}
        >
          <a
            href="/contact"
            className="luxury-btn-red"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',

              padding: '20px 52px',

              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: 11,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              textDecoration: 'none',

              background:
                'linear-gradient(135deg, #8B0000, #A30000, #B11226)',

              color: '#FFFFFF',

              border: '1px solid rgba(163,0,0,0.12)',

              boxShadow:
                '0 18px 50px rgba(163,0,0,0.22)',

              transition:
                'all 0.4s cubic-bezier(0.16,1,0.3,1)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                'translateY(-3px) scale(1.02)';

              e.currentTarget.style.boxShadow =
                '0 24px 60px rgba(163,0,0,0.28)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                'translateY(0) scale(1)';

              e.currentTarget.style.boxShadow =
                '0 18px 50px rgba(163,0,0,0.22)';
            }}
          >
            Begin Your Enquiry
          </a>
        </div>
      </div>
    </section>
  );
}