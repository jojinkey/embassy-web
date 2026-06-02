'use client';

import React from 'react';

type BrandMarkVariant = 'light' | 'dark';
type BrandMarkSize = 'sm' | 'md' | 'lg';

interface BrandMarkProps {
  variant?: BrandMarkVariant;
  size?: BrandMarkSize;
  className?: string;
}

const sizes: Record<BrandMarkSize, { name: number; est: number; width: number }> = {
  sm: { name: 16, est: 13, width: 140 },
  md: { name: 20, est: 16, width: 180 },
  lg: { name: 28, est: 20, width: 240 },
};

export default function BrandMark({
  variant = 'light',
  size = 'md',
  className = '',
}: BrandMarkProps) {
  const nameColor = variant === 'light' ? '#FAF7F2' : '#1A1A1A';
  const goldColor = '#C9A84C';
  const s = sizes[size];

  return (
    <div
      className={`brand-mark ${className}`}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '2px',
        width: s.width,
        userSelect: 'none',
      }}
    >
      {/* Primary wordmark */}
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontSize: s.name,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: nameColor,
          lineHeight: 1,
          whiteSpace: 'nowrap',
        }}
      >
        The Embassy
      </span>

      {/* Divider row with Est. 1948 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          width: '100%',
        }}
      >
        {/* Left rule */}
        <span
          style={{
            display: 'block',
            height: '1px',
            flex: 1,
            background: `rgba(201,168,76,0.45)`,
          }}
        />

        {/* Est. 1948 in Great Vibes */}
        <span
          style={{
            fontFamily: 'var(--font-script)',
            fontWeight: 400,
            fontSize: s.est,
            color: goldColor,
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          Est. 1948
        </span>

        {/* Right rule */}
        <span
          style={{
            display: 'block',
            height: '1px',
            flex: 1,
            background: `rgba(201,168,76,0.45)`,
          }}
        />
      </div>

      {/* Catering sub-label */}
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          fontSize: 9,
          letterSpacing: '0.30em',
          textTransform: 'uppercase',
          color: nameColor === '#FAF7F2'
            ? 'rgba(250,247,242,0.55)'
            : 'rgba(26,26,26,0.5)',
          lineHeight: 1,
          whiteSpace: 'nowrap',
          width: '100%',
          textAlign: 'center',
        }}
      >
        Catering
      </span>
    </div>
  );
}