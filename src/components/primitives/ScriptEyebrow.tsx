'use client';

import React, { useRef, useEffect } from 'react';

interface ScriptEyebrowProps {
  text?: string;
  /** Additional label shown above the script text in uppercase Jost */
  eyebrowLabel?: string;
  animate?: boolean;
  className?: string;
}

/**
 * ScriptEyebrow — the signature motif.
 * "Est. 1948" (or custom text) flanked by animated gold rule lines.
 * Rules draw outward from centre on mount when animate=true.
 */
export default function ScriptEyebrow({
  text = 'Est. 1948',
  eyebrowLabel,
  animate = false,
  className = '',
}: ScriptEyebrowProps) {
  const leftRuleRef = useRef<HTMLSpanElement>(null);
  const rightRuleRef = useRef<HTMLSpanElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animate) return;
    const left = leftRuleRef.current;
    const right = rightRuleRef.current;
    if (!left || !right) return;

    // Animate rules drawing outward
    left.style.width = '0px';
    right.style.width = '0px';
    left.style.transition = `width 0.85s cubic-bezier(0.25,0.46,0.45,0.94) 1.4s`;
    right.style.transition = `width 0.85s cubic-bezier(0.25,0.46,0.45,0.94) 1.4s`;

    // Trigger
    requestAnimationFrame(() => {
      left.style.width = '68px';
      right.style.width = '68px';
    });
  }, [animate]);

  return (
    <div
      ref={wrapperRef}
      className={`script-eyebrow ${className}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2px',
      }}
    >
      {/* Optional uppercase eyebrow label */}
      {eyebrowLabel && (
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            fontSize: 10,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: 'var(--estate-gold)',
            lineHeight: 1,
            marginBottom: 6,
          }}
        >
          {eyebrowLabel}
        </span>
      )}

      {/* Flanked rule row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        {/* Left gold rule */}
        <span
          ref={leftRuleRef}
          style={{
            display: 'block',
            width: animate ? 0 : 68,
            height: '1px',
            background: 'var(--estate-gold)',
            flexShrink: 0,
          }}
          aria-hidden="true"
        />

        {/* Script text — Great Vibes */}
        <span
          style={{
            fontFamily: 'var(--font-script)',
            fontWeight: 400,
            fontSize: 'clamp(34px, 3.4vw, 48px)',
            color: 'var(--estate-gold)',
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
          }}
        >
          {text}
        </span>

        {/* Right gold rule */}
        <span
          ref={rightRuleRef}
          style={{
            display: 'block',
            width: animate ? 0 : 68,
            height: '1px',
            background: 'var(--estate-gold)',
            flexShrink: 0,
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}