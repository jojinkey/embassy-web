// EMBASSY CATERING — src/components/primitives/ButtonSecondary.tsx
// Kept as the site's secondary API; renders the same one glass material.
'use client';

import React from 'react';
import GlassButton from './GlassButton';

type ButtonSecondaryProps = {
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  fullWidth?: boolean;
  theme?: 'light' | 'dark';
  style?: React.CSSProperties;
  tone?: 'auto' | 'clear' | 'light' | 'bar';
  target?: string;
  rel?: string;
  sublabel?: React.ReactNode;
  [key: string]: unknown;
};

export default function ButtonSecondary({
  children,
  href,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
  style,
  tone = 'auto',
  target,
  rel,
  sublabel,
}: ButtonSecondaryProps) {
  if (href) {
    return (
      <GlassButton
        href={href}
        className={className}
        style={style}
        tone={tone}
      emphasis="secondary"
        fullWidth={fullWidth}
        target={target}
        rel={rel}
        sublabel={sublabel}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {children}
      </GlassButton>
    );
  }
  return (
    <GlassButton
      type={type}
      className={className}
      style={style}
      tone={tone}
      emphasis="secondary"
      fullWidth={fullWidth}
      disabled={disabled}
      sublabel={sublabel}
      onClick={onClick as unknown as React.MouseEventHandler<HTMLButtonElement>}
    >
      {children}
    </GlassButton>
  );
}
