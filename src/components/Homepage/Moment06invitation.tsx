'use client';

import React, { useRef, useEffect } from 'react';
import ScriptEyebrow from '../primitives/ScriptEyebrow';

/**
 * Moment 06 — THE INVITATION (Single Image + CTA)
 * The conversion moment. One image. One promise. One action.
 * [ANIM_IMG-KEN-BURNS_slow-zoom-and-pan_15s-infinite]
 */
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
      htmlEl.style.transform = 'translateY(16px)';
      htmlEl.style.transition = `
        opacity 0.9s ${heritageEase} ${0.3 * i}s,
        transform 0.9s ${heritageEase} ${0.3 * i}s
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
      aria-label="Reserve your date — The Embassy Catering"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background image with Ken Burns */}
      {/* TODO: ASSET — [IMG_WEDDING-TABLE-WIDE_2400x1350_landscape_candlelit_cinematic] */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `var(--obsidian) url('/assets/wedding-table.webp') center/cover no-repeat`,
          animation: 'kenBurns 15s ease-in-out infinite alternate',
          willChange: 'transform',
        }}
      />

      {/* Overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            rgba(8,8,8,0.55),
            linear-gradient(to bottom, transparent 40%, rgba(8,8,8,0.85) 100%)
          `,
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 560,
          textAlign: 'center',
          padding: '0 var(--space-lg)',
        }}
      >
        {/* Eyebrow */}
        <div className="invitation-el">
          <ScriptEyebrow text="Est. 1948" />
        </div>

        {/* Headline */}
        <h2
          className="invitation-el"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: 'clamp(40px, 5vw, 72px)',
            color: 'var(--pure-white)',
            lineHeight: 1.1,
            letterSpacing: '-0.015em',
            marginTop: 32,
          }}
        >
          Reserve Your Date.
        </h2>

        {/* Subhead */}
        <p
          className="invitation-el"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            fontSize: 16,
            lineHeight: 1.6,
            color: 'rgba(250,247,242,0.75)',
            maxWidth: 460,
            margin: '24px auto 0',
          }}
        >
          Embassy books fourteen to eighteen months ahead for premium dates.
          Yours deserves the consideration.
        </p>

        {/* ButtonGold CTA */}
        <div className="invitation-el" style={{ marginTop: 48 }}>
          <a
            href="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '18px 40px',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: 11,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              background: 'var(--estate-gold)',
              color: 'var(--ink-black)',
              border: '1px solid var(--estate-gold)',
              textDecoration: 'none',
              transition: `
                background var(--dur-hover) var(--ease-heritage),
                color var(--dur-hover) var(--ease-heritage)
              `,
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = 'transparent';
              el.style.color = 'var(--estate-gold)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = 'var(--estate-gold)';
              el.style.color = 'var(--ink-black)';
            }}
          >
            Begin Your Enquiry
          </a>
        </div>
      </div>
    </section>
  );
}