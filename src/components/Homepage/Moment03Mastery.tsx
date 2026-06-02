'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';

/**
 * Moment 03 — THE MASTERY (Chef & Craft)
 * Video on left, editorial text on right.
 * [ANIM_FADE-IN_1.2s_ceremonialFade_on-scroll-70%]
 */
export default function Moment03Mastery() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (videoRef.current) {
      videoRef.current.style.opacity = '0';
      videoRef.current.style.transition = `opacity 1.2s cubic-bezier(0.6,0,0.4,1)`;
    }
    if (textRef.current) {
      textRef.current.style.opacity = '0';
      textRef.current.style.transform = 'translateY(20px)';
      textRef.current.style.transition = `
        opacity 1.2s cubic-bezier(0.25,0.46,0.45,0.94) 0.3s,
        transform 1.2s cubic-bezier(0.25,0.46,0.45,0.94) 0.3s
      `;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered.current) {
            triggered.current = true;
            if (videoRef.current) videoRef.current.style.opacity = '1';
            if (textRef.current) {
              textRef.current.style.opacity = '1';
              textRef.current.style.transform = 'translateY(0)';
            }
          }
        });
      },
      { threshold: 0.30 } // ~70% viewport
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="moment-03-mastery"
      ref={sectionRef}
      aria-label="Gastronomy — The Mastery of Craft"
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
          gridTemplateColumns: '1fr 1fr',
          gap: 0,
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        {/* ── LEFT: Chef Video ── */}
        <div
          ref={videoRef}
          style={{
            opacity: 0,
            padding: 64,
            willChange: 'opacity',
          }}
        >
          {/* TODO: ASSET — [VID_CHEF-PLATING-MACRO_1080x1350_8s-loop_warm-gold-light] */}
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-label="Chef's hands plating a dish"
            poster="/assets/chef-plating-poster.webp"
            // TODO: ASSET — [IMG_CHEF-PLATING-POSTER_1080x1350]
            style={{
              width: '100%',
              aspectRatio: '4/5',
              objectFit: 'cover',
              display: 'block',
            }}
          >
            {/* TODO: ASSET — [VID_CHEF-PLATING-MACRO_1080x1350_8s-loop_warm-gold-light] */}
            <source src="/assets/chef-plating.webm" type="video/webm" />
            <source src="/assets/chef-plating.mp4" type="video/mp4" />
          </video>
        </div>

        {/* ── RIGHT: Editorial Copy ── */}
        <div
          ref={textRef}
          style={{
            opacity: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            maxWidth: 420,
            padding: '64px 48px',
          }}
        >
          {/* Eyebrow */}
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: 10,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: 'var(--estate-gold)',
              lineHeight: 1,
            }}
          >
            Gastronomy
          </span>

          {/* Headline */}
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: 'clamp(32px, 3.6vw, 52px)',
              color: 'var(--ivory-parchment)',
              lineHeight: 1.15,
              letterSpacing: '-0.01em',
              marginTop: 24,
            }}
          >
            Recipes carried forward by memory.
          </h2>

          {/* Editorial lede */}
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: 18,
              lineHeight: 1.65,
              color: 'rgba(250,247,242,0.72)',
              marginTop: 32,
              maxWidth: 420,
            }}
          >
            Our chefs do not follow recipes. They carry forward the flavours that made
            The Embassy Restaurant the talk of Connaught Place for three decades —
            passed from generation to generation, plated as it has always been plated.
          </p>

          {/* Text Link */}
          <Link
            href="/gastronomy"
            className="underline-draw"
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: 13,
              letterSpacing: '0.06em',
              color: 'var(--estate-gold)',
              textDecoration: 'none',
              marginTop: 40,
              display: 'inline-block',
              transition: 'opacity var(--dur-hover) var(--ease-heritage)',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            Visit our gastronomy →
          </Link>
        </div>
      </div>

      {/* Responsive */}
      <style jsx>{`
        @media (max-width: 768px) {
          #moment-03-mastery > .container {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}