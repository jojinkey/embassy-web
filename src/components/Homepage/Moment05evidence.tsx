'use client';

import React, { useRef, useEffect } from 'react';

/**
 * Moment 05 — THE EVIDENCE (One Testimonial)
 * One quote. One name. No carousel. No "what our clients say" header.
 * [ANIM_QUOTE-REVEAL_split-text-line-stagger_1.4s_embassyReveal]
 */
export default function Moment05Evidence() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteMarkRef = useRef<HTMLSpanElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const attributionRef = useRef<HTMLDivElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ease = 'cubic-bezier(0.16,1,0.3,1)';

    // Initial hidden states
    [quoteMarkRef.current, attributionRef.current].forEach(el => {
      if (el) { el.style.opacity = '0'; }
    });

    // Headline lines — clip reveal
    [line1Ref.current, line2Ref.current].forEach(ref => {
      if (!ref) return;
      const inner = ref.querySelector('.quote-inner') as HTMLElement;
      if (inner) inner.style.transform = 'translateY(110%)';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered.current) {
            triggered.current = true;

            // Quote mark
            setTimeout(() => {
              if (quoteMarkRef.current) {
                quoteMarkRef.current.style.transition = `opacity 0.8s ${ease}`;
                quoteMarkRef.current.style.opacity = '1';
              }
            }, 100);

            // Line 1 — 0.18s stagger
            setTimeout(() => {
              const inner = line1Ref.current?.querySelector('.quote-inner') as HTMLElement;
              if (inner) {
                inner.style.transition = `transform 1.4s ${ease}`;
                inner.style.transform = 'translateY(0)';
              }
            }, 300);

            // Line 2
            setTimeout(() => {
              const inner = line2Ref.current?.querySelector('.quote-inner') as HTMLElement;
              if (inner) {
                inner.style.transition = `transform 1.4s ${ease}`;
                inner.style.transform = 'translateY(0)';
              }
            }, 480); // 300 + 180ms stagger

            // Attribution
            setTimeout(() => {
              if (attributionRef.current) {
                attributionRef.current.style.transition = `opacity 1.0s cubic-bezier(0.6,0,0.4,1)`;
                attributionRef.current.style.opacity = '1';
              }
            }, 900);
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
      id="moment-05-evidence"
      ref={sectionRef}
      aria-label="A word from our guests"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        background: 'var(--ivory-parchment)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-6xl) var(--space-lg)',
      }}
    >
      <div
        style={{
          maxWidth: 720,
          width: '100%',
          textAlign: 'center',
        }}
      >
        {/* Decorative opening quote glyph */}
        <span
          ref={quoteMarkRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            fontFamily: 'var(--font-script)',
            fontSize: 60,
            color: 'rgba(201,168,76,0.4)',
            lineHeight: 1,
            display: 'block',
            marginBottom: 24,
          }}
        >
          &#8220;
        </span>

        {/* Quote Line 1 */}
        <div
          ref={line1Ref}
          style={{ overflow: 'hidden' }}
          aria-hidden="true"
        >
          <div
            className="quote-inner"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: 'clamp(28px, 3.2vw, 44px)',
              color: 'var(--ink-black)',
              lineHeight: 1.4,
              transform: 'translateY(110%)',
              willChange: 'transform',
            }}
          >
            Piping hot food at four in the morning.
          </div>
        </div>

        {/* Quote Line 2 */}
        <div
          ref={line2Ref}
          style={{ overflow: 'hidden' }}
          aria-hidden="true"
        >
          <div
            className="quote-inner"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: 'clamp(28px, 3.2vw, 44px)',
              color: 'var(--ink-black)',
              lineHeight: 1.4,
              transform: 'translateY(110%)',
              willChange: 'transform',
            }}
          >
            And that too — with a smile.
          </div>
        </div>

        {/* SR-accessible full quote */}
        <blockquote className="sr-only">
          <p>Piping hot food at four in the morning. And that too — with a smile.</p>
          <footer>— Shradha, Wedding Reception 2023</footer>
        </blockquote>

        {/* Attribution */}
        <div
          ref={attributionRef}
          style={{
            opacity: 0,
            marginTop: 48,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
          aria-hidden="true"
        >
          {/* Thin gold rule */}
          <span
            style={{
              display: 'block',
              width: 40,
              height: 1,
              background: 'var(--estate-gold)',
            }}
          />

          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: 11,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'var(--ink-black)',
              lineHeight: 1,
            }}
          >
            Shradha
          </span>

          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 10,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(26,26,26,0.5)',
              lineHeight: 1,
              marginTop: -8,
            }}
          >
            Wedding Reception · 2023
          </span>
        </div>
      </div>
    </section>
  );
}