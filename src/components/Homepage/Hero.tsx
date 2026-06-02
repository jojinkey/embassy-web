'use client';

import React, { useEffect, useRef } from 'react';
import ScriptEyebrow from '../primitives/ScriptEyebrow';
import ButtonPrimary from '../primitives/ButtonPrimary';
import ButtonSecondary from '../primitives/ButtonSecondary';
import EmberParticles from '../ui/EmberParticles';

/**
 * Moment 01 — THE ARRIVAL (HERO)
 * Full 8-beat entrance animation as specified in Phase 1.
 */
export default function Hero() {
  const navBarRef = useRef<HTMLElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Set initial hidden states
    const setHidden = (el: HTMLElement | null, extra: Partial<CSSStyleDeclaration> = {}) => {
      if (!el) return;
      el.style.opacity = '0';
      Object.assign(el.style, extra);
    };

    const navEl = document.querySelector('nav') as HTMLElement;
    setHidden(navEl);
    setHidden(eyebrowRef.current);
    setHidden(taglineRef.current);
    setHidden(ctaRef.current, { transform: 'translateY(12px)' });
    setHidden(scrollRef.current);
    setHidden(trustRef.current, { transform: 'translateY(100%)' });

    // Clip-path initial for headline lines
    if (line1Ref.current) {
      const inner = line1Ref.current.querySelector('.line-inner') as HTMLElement;
      if (inner) inner.style.transform = 'translateY(110%)';
    }
    if (line2Ref.current) {
      const inner = line2Ref.current.querySelector('.line-inner') as HTMLElement;
      if (inner) inner.style.transform = 'translateY(110%)';
    }

    const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
    const heritageEase = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    const ceremonialEase = 'cubic-bezier(0.6, 0, 0.4, 1)';

    const animate = (
      el: HTMLElement | null,
      delay: number,
      styles: Partial<CSSStyleDeclaration>,
      duration = '1.0s',
      easing = ease
    ) => {
      if (!el) return;
      setTimeout(() => {
        el.style.transition = `all ${duration} ${easing}`;
        Object.assign(el.style, styles);
      }, delay);
    };

    // THE 8-BEAT REVEAL — delays in ms (offset by 400ms base)
    // T+0.4s  Nav fade in
    animate(navEl, 400, { opacity: '1' }, '1.2s', ceremonialEase);

    // T+1.0s  Eyebrow appears
    animate(eyebrowRef.current, 1000, { opacity: '1', transform: 'translateY(0)' }, '1.0s', heritageEase);

    // T+1.4s  Gold rules (handled inside ScriptEyebrow via animate prop already)

    // T+1.9s  Headline Line 1 rises (clip reveal)
    setTimeout(() => {
      const inner = line1Ref.current?.querySelector('.line-inner') as HTMLElement;
      if (inner) {
        inner.style.transition = `transform 1.5s ${ease}`;
        inner.style.transform = 'translateY(0)';
      }
    }, 1900);

    // T+2.4s  Headline Line 2 rises
    setTimeout(() => {
      const inner = line2Ref.current?.querySelector('.line-inner') as HTMLElement;
      if (inner) {
        inner.style.transition = `transform 1.5s ${ease}`;
        inner.style.transform = 'translateY(0)';
      }
    }, 2400);

    // T+3.1s  Tagline fades in
    animate(taglineRef.current, 3100, { opacity: '1' }, '1.1s', ceremonialEase);

    // T+3.6s  CTA row appears
    animate(ctaRef.current, 3600, { opacity: '1', transform: 'translateY(0)' }, '0.95s', heritageEase);

    // T+3.9s  Scroll indicator
    animate(scrollRef.current, 3900, { opacity: '1' }, '0.9s', ease);

    // T+4.1s  Trust strip slides up
    animate(trustRef.current, 4100, { opacity: '1', transform: 'translateY(0)' }, '1.2s', ease);
  }, []);

  return (
    <section
      id="moment-01-arrival"
      aria-label="Hero — The Embassy Catering since 1948"
      style={{
        position: 'relative',
        width: '100%',
        height: '100svh',
        minHeight: '600px',
        background: 'var(--obsidian)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* ── BACKGROUND MEDIA ─────────────────────── */}
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        // HIGH-END LUXURY POSTER IMAGE REPLACEMENT
        poster="https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?q=80&w=1920&auto=format&fit=crop"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.4,
          zIndex: 0,
        }}
      >
        {/* Commented out local videos to stop 404 errors. The poster image above will show perfectly! */}
        {/* <source src="/assets/hero-loop.webm" type="video/webm" /> */}
        {/* <source src="/assets/hero-loop.mp4" type="video/mp4" /> */}
      </video>

      {/* ── ATMOSPHERIC BREATHE ─────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background: `
            radial-gradient(circle at 50% 50%,
              rgba(139,26,26,0.18) 0%,
              rgba(139,26,26,0.06) 35%,
              transparent 65%
            )
          `,
          animation: 'bgBreathe 10s var(--ease-ceremonial) infinite alternate',
        }}
      />

      {/* ── GOLD SHIMMER ────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background: `linear-gradient(
            105deg,
            transparent 40%,
            rgba(201,168,76,0.025) 50%,
            transparent 60%
          )`,
          backgroundSize: '300% 100%',
          animation: 'goldShimmer 8s linear infinite',
        }}
      />

      {/* ── SCAN LINE ───────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: '1px',
          zIndex: 1,
          background: `linear-gradient(
            to right,
            transparent 0%,
            rgba(255,255,255,0.035) 50%,
            transparent 100%
          )`,
          animation: 'scanLine 14s linear infinite',
        }}
      />

      {/* ── EMBER PARTICLES ─────────────────────── */}
      <EmberParticles />

      {/* ── HERO CONTENT ────────────────────────── */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 var(--space-lg)',
          maxWidth: '900px',
          width: '100%',
        }}
      >
        {/* Script Eyebrow — Est. 1948 */}
        <div ref={eyebrowRef} style={{ opacity: 0 }}>
          <ScriptEyebrow text="Est. 1948" animate={false} />
        </div>

        {/* Headline Line 1 — clip overflow reveal */}
        <div
          ref={line1Ref}
          style={{
            overflow: 'hidden',
            marginTop: 24,
            lineHeight: 1,
          }}
          aria-hidden="true"
        >
          <div
            className="line-inner"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: 'clamp(40px, 5.5vw, 82px)',
              color: 'var(--pure-white)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              transform: 'translateY(110%)',
              willChange: 'transform',
            }}
          >
            When The Celebration
          </div>
        </div>

        {/* Headline Line 2 — italic */}
        <div
          ref={line2Ref}
          style={{ overflow: 'hidden', lineHeight: 1 }}
          aria-hidden="true"
        >
          <div
            className="line-inner"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontStyle: 'italic',
              fontSize: 'clamp(40px, 5.5vw, 82px)',
              color: 'var(--pure-white)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              transform: 'translateY(110%)',
              willChange: 'transform',
            }}
          >
            Must Be Remembered.
          </div>
        </div>

        {/* Screen-reader accessible headline */}
        <h1 className="sr-only">
          When The Celebration Must Be Remembered — The Embassy Catering Since 1948
        </h1>

        {/* Tagline */}
        <div
          ref={taglineRef}
          style={{
            opacity: 0,
            marginTop: 28,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          {['Luxury Multi-Cuisine Catering', 'Delhi NCR', 'Since 1948'].map(
            (item, i) => (
              <React.Fragment key={item}>
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'block',
                      width: 3,
                      height: 3,
                      borderRadius: '50%',
                      background: 'var(--estate-gold)',
                      flexShrink: 0,
                    }}
                  />
                )}
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 400,
                    fontSize: 11,
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: 'rgba(212,196,168,0.72)',
                    lineHeight: 1,
                  }}
                >
                  {item}
                </span>
              </React.Fragment>
            )
          )}
        </div>

        {/* CTA Row */}
        <div
          ref={ctaRef}
          style={{
            opacity: 0,
            transform: 'translateY(12px)',
            marginTop: 40,
            display: 'flex',
            gap: 16,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <ButtonPrimary href="/contact">
            Plan Your Celebration
          </ButtonPrimary>
          <ButtonSecondary href="/legacy">
            View Our Legacy →
          </ButtonSecondary>
        </div>
      </div>

      {/* ── SCROLL INDICATOR ────────────────────── */}
      <div
        ref={scrollRef}
        style={{
          opacity: 0,
          position: 'absolute',
          bottom: 72,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 9,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: 'rgba(201,168,76,0.45)',
            lineHeight: 1,
          }}
        >
          Scroll
        </span>
        {/* Gold drain track */}
        <div
          style={{
            width: 1,
            height: 34,
            background: 'rgba(201,168,76,0.18)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'var(--estate-gold)',
              animation: 'scrollDrain 1.9s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      {/* ── TRUST STRIP ─────────────────────────── */}
      <TrustStrip ref={trustRef} />
    </section>
  );
}

/* ── TRUST STRIP ── */
const TRUST_ITEMS = [
  'Brand Icon Award · Best Caterer Delhi NCR',
  'Times Food Award · Embassy Restaurant',
  'Times Food Award · Kampai',
  '10,000,000+ Guests Served',
  '75+ Years of Culinary Excellence',
];

const TrustStrip = React.forwardRef<HTMLDivElement>((_, ref) => {
  const itemStyle: React.CSSProperties = {
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    fontSize: 9,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    color: 'var(--estate-gold)',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  };

  const dotStyle: React.CSSProperties = {
    width: 2,
    height: 2,
    borderRadius: '50%',
    background: 'rgba(201,168,76,0.35)',
    flexShrink: 0,
  };

  return (
    <div
      ref={ref}
      aria-label="Awards and recognition"
      style={{
        opacity: 0,
        transform: 'translateY(100%)',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 50,
        background: 'rgba(5,3,2,0.85)',
        borderTop: '1px solid rgba(201,168,76,0.18)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        zIndex: 10,
      }}
    >
      {/* Desktop — static */}
      <div
        className="trust-desktop"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          width: '100%',
          padding: '0 var(--space-3xl)',
        }}
      >
        {TRUST_ITEMS.map((item, i) => (
          <React.Fragment key={item}>
            {i > 0 && <span aria-hidden="true" style={dotStyle} />}
            <span style={itemStyle}>{item}</span>
          </React.Fragment>
        ))}
      </div>

      {/* Mobile — marquee */}
      <div
        className="trust-mobile"
        style={{
          display: 'none',
          overflow: 'hidden',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            animation: 'marquee 35s linear infinite',
            width: 'max-content',
          }}
        >
          {/* Duplicate for seamless loop */}
          {[...TRUST_ITEMS, ...TRUST_ITEMS].map((item, i) => (
            <React.Fragment key={`${item}-${i}`}>
              {i > 0 && <span aria-hidden="true" style={dotStyle} />}
              <span style={itemStyle}>{item}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .trust-desktop { display: none !important; }
          .trust-mobile  { display: flex !important; }
        }
      `}</style>
    </div>
  );
});

TrustStrip.displayName = 'TrustStrip';