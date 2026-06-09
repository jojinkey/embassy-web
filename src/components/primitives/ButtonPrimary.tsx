// EMBASSY CATERING — src/components/primitives/ButtonPrimary.tsx — Optimized June 8, 2026
'use client';

import React, { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';
import Link from 'next/link';

type ButtonPrimaryProps = {
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  fullWidth?: boolean;
} & (ButtonHTMLAttributes<HTMLButtonElement> | AnchorHTMLAttributes<HTMLAnchorElement>);

export default function ButtonPrimary({
  children,
  href,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
  ...rest
}: ButtonPrimaryProps) {
  
  // Combine our global styling tokens.
  // .luxury-btn-red handles the gradient, border, cinematic hover lift, and shadow.
  // .type-button enforces the strict Jost typography hierarchy.
  const combinedClasses = `luxury-btn-red type-button ${className}`.trim();

  // Minimal inline styles to handle layout constraints and state
  const dynamicStyles: React.CSSProperties = {
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.5 : 1,
    pointerEvents: disabled ? 'none' : 'auto',
    whiteSpace: 'nowrap',
  };

  if (href) {
    return (
      <Link
        href={href}
        className={combinedClasses}
        style={dynamicStyles}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={combinedClasses}
      style={dynamicStyles}
      onClick={onClick}
      disabled={disabled}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}