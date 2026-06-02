'use client';

import React from 'react';
import Link from 'next/link';

interface ButtonSecondaryProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  fullWidth?: boolean;
  /** 'light' uses white outline on dark bg; 'dark' uses ink outline on light bg */
  theme?: 'light' | 'dark';
}

/**
 * ButtonSecondary — Outline CTA.
 * Default: white outline on dark backgrounds.
 * theme='dark': ink outline on light backgrounds.
 */
export default function ButtonSecondary({
  children,
  href,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
  theme = 'light',
}: ButtonSecondaryProps) {
  const borderColor = theme === 'light'
    ? 'rgba(250,247,242,0.55)'
    : 'rgba(26,26,26,0.45)';
  const textColor = theme === 'light'
    ? 'var(--pure-white)'
    : 'var(--ink-black)';
  const hoverBorder = 'var(--estate-gold)';
  const hoverText = 'var(--estate-gold)';

  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px 40px',
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    fontSize: 11,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    lineHeight: 1,
    background: 'transparent',
    color: textColor,
    border: `1px solid ${borderColor}`,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: `
      border-color var(--dur-hover) var(--ease-heritage),
      color var(--dur-hover) var(--ease-heritage)
    `,
    width: fullWidth ? '100%' : 'auto',
    whiteSpace: 'nowrap',
    textDecoration: 'none',
  };

  const hoverHandlers = {
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      const el = e.currentTarget as HTMLElement;
      el.style.borderColor = hoverBorder;
      el.style.color = hoverText;
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      const el = e.currentTarget as HTMLElement;
      el.style.borderColor = borderColor;
      el.style.color = textColor;
    },
  };

  if (href) {
    return (
      <Link
        href={href}
        className={`btn-secondary ${className}`}
        style={baseStyle}
        {...hoverHandlers}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={`btn-secondary ${className}`}
      style={baseStyle}
      onClick={onClick}
      disabled={disabled}
      {...hoverHandlers}
    >
      {children}
    </button>
  );
}