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

/**
 * ButtonPrimary — Heritage Crimson #8B1A1A background.
 * Hover: transparent with gold border.
 * Phase 0 primitive — do not modify colours.
 */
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
    background: 'var(--heritage-crimson)',
    color: 'var(--pure-white)',
    border: '1px solid var(--heritage-crimson)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: `
      background var(--dur-hover) var(--ease-heritage),
      color var(--dur-hover) var(--ease-heritage),
      border-color var(--dur-hover) var(--ease-heritage)
    `,
    width: fullWidth ? '100%' : 'auto',
    whiteSpace: 'nowrap',
    textDecoration: 'none',
  };

  const hoverHandlers = {
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      const el = e.currentTarget as HTMLElement;
      el.style.background = 'transparent';
      el.style.borderColor = 'var(--estate-gold)';
      el.style.color = 'var(--estate-gold)';
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      const el = e.currentTarget as HTMLElement;
      el.style.background = 'var(--heritage-crimson)';
      el.style.borderColor = 'var(--heritage-crimson)';
      el.style.color = 'var(--pure-white)';
    },
  };

  if (href) {
    return (
      <Link
        href={href}
        className={`btn-primary ${className}`}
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
      className={`btn-primary ${className}`}
      style={baseStyle}
      onClick={onClick}
      disabled={disabled}
      {...hoverHandlers}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}