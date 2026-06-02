'use client';

import React, { useEffect, useState } from 'react';

type BrandMarkVariant = 'light' | 'dark';
type BrandMarkSize = 'sm' | 'md' | 'lg';

interface BrandMarkProps {
  variant?: BrandMarkVariant;
  size?: BrandMarkSize;
  className?: string;
}

const sizes: Record<BrandMarkSize, { width: number }> = {
  sm: { width: 108 },
  md: { width: 150 },
  lg: { width: 215 },
};

export default function BrandMark({
  size = 'md',
  className = '',
}: BrandMarkProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 120);

    return () => clearTimeout(timer);
  }, []);

  const s = sizes[size];

  return (
    <div
      className={`brand-mark ${className}`}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: s.width,
        maxWidth: '100%',
        transition:
          'transform 1.2s cubic-bezier(0.16,1,0.3,1), opacity 1.2s cubic-bezier(0.16,1,0.3,1)',
        transform: mounted
          ? 'translateY(0px) scale(1)'
          : 'translateY(10px) scale(0.94)',
        opacity: mounted ? 1 : 0,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-14%',
          background:
            'radial-gradient(circle, rgba(177,18,38,0.08), transparent 72%)',
          filter: 'blur(22px)',
          pointerEvents: 'none',
          animation: 'logoGlow 5s ease-in-out infinite',
        }}
      />

      <img
        src="/assets/embassy-logo.png"
        alt="The Embassy Catering"
        style={{
          width: '100%',
          height: 'auto',
          objectFit: 'contain',
          display: 'block',
          position: 'relative',
          zIndex: 2,
          filter: 'drop-shadow(0 8px 20px rgba(163,0,0,0.10))',
          animation: 'logoFloat 5s ease-in-out infinite',
        }}
      />

      <style jsx>{`
        @keyframes logoFloat {
          0%,
          100% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(-2px);
          }
        }

        @keyframes logoGlow {
          0%,
          100% {
            opacity: 0.45;
            transform: scale(1);
          }

          50% {
            opacity: 0.9;
            transform: scale(1.03);
          }
        }
      `}</style>
    </div>
  );
}