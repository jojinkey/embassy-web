// EMBASSY CATERING — src/components/Homepage/Moment06invitation.tsx — Optimized June 8, 2026
'use client';

import React, { useRef, useEffect } from 'react';
import ScriptEyebrow from '../primitives/ScriptEyebrow';
import ButtonPrimary from '../primitives/ButtonPrimary';

export default function Moment06Invitation() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    // Respect accessibility constraints
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const elements = contentRef.current?.querySelectorAll('.invitation-el');

    // Setup initial animation states
    elements?.forEach((el, i) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(24px)';
      // Staggered reveal using our strictly enforced token
      htmlEl.style.transition = `
        opacity 1.2s var(--ease-embassy) ${0.15 * i}s,
        transform 1.2s var(--ease-embassy) ${0.15 * i}s
      `;
    });

    // Cinematic Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !triggered.current) {
            triggered.current = true; // One-shot execution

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
      className="section section-white-red"
      aria-label="Reserve your date — The Embassy Catering"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        // Mandatory section gradient locked per instructions
        background: 'linear-gradient(180deg, #ffffff 0%, #fff7f7 40%, #ffffff 100%)',
      } as React.CSSProperties}
    >
      {/* PREMIUM RADIAL GLOW (Corrected to Primary Red RGB: 177, 18, 38) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(177, 18, 38, 0.08), transparent 60%)',
          pointerEvents: 'none',
        } as React.CSSProperties}
      />

      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '800px',
          textAlign: 'center',
          padding: '0 var(--space-xl)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        } as React.CSSProperties}
      >
        {/* ADDED MANDATORY SCRIPT EYEBROW */}
        <div className="invitation-el">
          <ScriptEyebrow 
            text="An Invitation" 
            animate 
            color="var(--color-primary)" 
          />
        </div>

        {/* HEADLINE */}
        <h2
          className="invitation-el type-hero"
          style={{
            color: 'var(--color-primary)',
            marginTop: 'var(--space-md)',
            textShadow: '0 10px 40px rgba(177, 18, 38, 0.10)',
          } as React.CSSProperties}
        >
          Reserve Your Date.
        </h2>

        {/* PARAGRAPH */}
        <p
          className="invitation-el type-body-large"
          style={{
            color: 'var(--color-red-deep)',
            maxWidth: '620px',
            margin: 'var(--space-lg) auto 0',
          } as React.CSSProperties}
        >
          Embassy books fourteen to eighteen months ahead for premium dates.
          Yours deserves the consideration.
        </p>

        {/* CALL TO ACTION */}
        <div
          className="invitation-el"
          style={{ marginTop: 'var(--space-3xl)' } as React.CSSProperties}
        >
          <ButtonPrimary 
            href="/contact"
            style={{
              // Explicitly enforcing the exact reversed gradient string as requested
              backgroundImage: 'linear-gradient(135deg, #8B0000, #A30000, #B11226)',
              padding: '20px 52px',
            } as React.CSSProperties}
          >
            Begin Your Enquiry
          </ButtonPrimary>
        </div>
      </div>
    </section>
  );
}