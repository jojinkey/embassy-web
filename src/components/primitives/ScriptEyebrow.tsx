'use client';

import React, { useRef, useEffect } from 'react';

interface ScriptEyebrowProps {
  text?: string;
  eyebrowLabel?: string;
  animate?: boolean;
  className?: string;
}

export default function ScriptEyebrow({
  text = 'Est. 1948',
  eyebrowLabel,
  animate = true,
  className = '',
}: ScriptEyebrowProps) {
  const leftRuleRef = useRef<HTMLSpanElement>(null);
  const rightRuleRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion || !animate) return;

    const left = leftRuleRef.current;
    const right = rightRuleRef.current;
    const textEl = textRef.current;
    const dot = dotRef.current;

    if (left) {
      left.style.width = '0px';
      left.style.opacity = '0';
    }

    if (right) {
      right.style.width = '0px';
      right.style.opacity = '0';
    }

    if (textEl) {
      textEl.style.opacity = '0';
      textEl.style.transform = 'translateY(14px) scale(0.96)';
      textEl.style.filter = 'blur(6px)';
    }

    if (dot) {
      dot.style.opacity = '0';
      dot.style.transform = 'scale(0)';
    }

    requestAnimationFrame(() => {
      if (textEl) {
        textEl.style.transition =
          'all 1.1s cubic-bezier(0.16,1,0.3,1)';
        textEl.style.opacity = '1';
        textEl.style.transform = 'translateY(0) scale(1)';
        textEl.style.filter = 'blur(0px)';
      }

      setTimeout(() => {
        if (dot) {
          dot.style.transition =
            'all 0.7s cubic-bezier(0.16,1,0.3,1)';
          dot.style.opacity = '1';
          dot.style.transform = 'scale(1)';
        }
      }, 350);

      setTimeout(() => {
        if (left) {
          left.style.transition =
            'all 0.9s cubic-bezier(0.25,0.46,0.45,0.94)';
          left.style.width = '74px';
          left.style.opacity = '1';
        }

        if (right) {
          right.style.transition =
            'all 0.9s cubic-bezier(0.25,0.46,0.45,0.94)';
          right.style.width = '74px';
          right.style.opacity = '1';
        }
      }, 520);
    });
  }, [animate]);

  return (
    <div
      className={`script-eyebrow ${className}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
      }}
    >
      {eyebrowLabel && (
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: 10,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.88)',
            lineHeight: 1,
            marginBottom: 8,
            textShadow: '0 6px 20px rgba(0,0,0,0.45)',
          }}
        >
          {eyebrowLabel}
        </span>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <span
          ref={leftRuleRef}
          style={{
            display: 'block',
            width: animate ? 0 : 74,
            height: '1px',
            background:
              'linear-gradient(90deg, transparent, rgba(255,255,255,0.78))',
            boxShadow: '0 0 14px rgba(255,255,255,0.22)',
            flexShrink: 0,
          }}
          aria-hidden="true"
        />

        <span
          ref={dotRef}
          aria-hidden="true"
          style={{
            width: 18,
            height: 18,
            borderRadius: '50%',
            background: '#D3132F',
            boxShadow:
              '0 0 18px rgba(211,19,47,0.75), 0 0 34px rgba(211,19,47,0.32)',
            display: 'inline-block',
            flexShrink: 0,
          }}
        />

        <span
          ref={textRef}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(42px, 4vw, 72px)',
            color: 'rgba(255,255,255,0.92)',
            lineHeight: 1,
            whiteSpace: 'nowrap',
            letterSpacing: '-0.03em',
            textShadow:
              '0 10px 34px rgba(0,0,0,0.58), 0 0 24px rgba(177,18,38,0.18)',
            animation: animate
              ? 'scriptFloat 4.5s ease-in-out infinite'
              : 'none',
          }}
        >
          {text}
        </span>

        <span
          ref={rightRuleRef}
          style={{
            display: 'block',
            width: animate ? 0 : 74,
            height: '1px',
            background:
              'linear-gradient(90deg, rgba(255,255,255,0.78), transparent)',
            boxShadow: '0 0 14px rgba(255,255,255,0.22)',
            flexShrink: 0,
          }}
          aria-hidden="true"
        />
      </div>

      <style jsx>{`
        @keyframes scriptFloat {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-3px);
          }
        }
      `}</style>
    </div>
  );
}