// EMBASSY CATERING — src/components/primitives/ButtonPrimary.tsx
// Kept as the site's primary API; renders the one glass material.
'use client';

import React from 'react';
import GlassButton from './GlassButton';

type ButtonPrimaryProps = {
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  fullWidth?: boolean;
  style?: React.CSSProperties;
  tone?: 'auto' | 'clear' | 'light' | 'bar';
  target?: string;
  rel?: string;
  sublabel?: React.ReactNode;
  [key: string]: unknown;
};

export default function ButtonPrimary({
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
}: ButtonPrimaryProps) {
  if (href) {
    return (
      <GlassButton
        href={href}
        className={className}
        style={style}
        tone={tone}
      emphasis="primary"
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
      emphasis="primary"
      fullWidth={fullWidth}
      disabled={disabled}
      sublabel={sublabel}
      onClick={onClick as unknown as React.MouseEventHandler<HTMLButtonElement>}
    >
      {children}
    </GlassButton>
  );
}
