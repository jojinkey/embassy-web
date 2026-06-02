'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import BrandMark from './BrandMark';

const NAV_LINKS = [
  { label: 'Legacy',      href: '/legacy' },
  { label: 'Weddings',    href: '/weddings' },
  { label: 'Events',      href: '/events' },
  { label: 'Gastronomy',  href: '/gastronomy' },
  { label: 'Journal',     href: '/journal' },
];

/**
 * NavBar — global navigation.
 * Transparent → solid on scroll past 80px.
 * Mobile: hamburger triggers NavOverlay.
 */
export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when overlay is open
  useEffect(() => {
    document.body.style.overflow = overlayOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [overlayOpen]);

  const navStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 'var(--z-nav)' as any,
    height: 72,
    display: 'flex',
    alignItems: 'center',
    padding: '0 var(--space-3xl)',
    background: scrolled
      ? 'rgba(8,8,8,0.92)'
      : 'transparent',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    borderBottom: scrolled
      ? '1px solid rgba(201,168,76,0.12)'
      : '1px solid transparent',
    transition: `
      background 0.6s var(--ease-ceremonial),
      border-color 0.6s var(--ease-ceremonial),
      backdrop-filter 0.6s var(--ease-ceremonial)
    `,
  };

  return (
    <>
      <nav
        ref={navRef}
        style={navStyle}
        aria-label="Main navigation"
        role="navigation"
      >
        {/* Brand Mark */}
        <Link
          href="/"
          aria-label="The Embassy Catering — Home"
          style={{ textDecoration: 'none', flexShrink: 0 }}
        >
          <BrandMark variant="light" size="sm" />
        </Link>

        {/* Desktop nav links — centred */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            gap: 40,
          }}
          role="list"
          aria-label="Navigation links"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              role="listitem"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: 11,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'rgba(250,247,242,0.72)',
                textDecoration: 'none',
                transition: `color var(--dur-hover) var(--ease-heritage)`,
                lineHeight: 1,
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--estate-gold)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,247,242,0.72)')}
              className="nav-desktop-link"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA — Book a Tasting */}
        <Link
          href="/book-a-tasting"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            fontSize: 10,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--estate-gold)',
            border: '1px solid rgba(201,168,76,0.45)',
            padding: '10px 20px',
            textDecoration: 'none',
            transition: `
              border-color var(--dur-hover) var(--ease-heritage),
              color var(--dur-hover) var(--ease-heritage),
              background var(--dur-hover) var(--ease-heritage)
            `,
            display: 'none', // hidden on mobile, shown via CSS below
          }}
          className="nav-cta"
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(201,168,76,0.08)';
            e.currentTarget.style.borderColor = 'var(--estate-gold)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.borderColor = 'rgba(201,168,76,0.45)';
          }}
        >
          Book a Tasting
        </Link>

        {/* Hamburger — mobile only */}
        <button
          onClick={() => setOverlayOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={overlayOpen}
          aria-controls="nav-overlay"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
            marginLeft: 'auto',
          }}
          className="nav-hamburger"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: 'block',
                width: 24,
                height: 1,
                background: 'var(--ivory-parchment)',
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile Nav Overlay */}
      <NavOverlay
        open={overlayOpen}
        onClose={() => setOverlayOpen(false)}
        links={NAV_LINKS}
      />

      {/* Responsive styles via style tag */}
      <style jsx>{`
        @media (min-width: 900px) {
          .nav-cta { display: inline-flex !important; }
          .nav-hamburger { display: none !important; }
        }
        @media (max-width: 899px) {
          .nav-desktop-link { display: none !important; }
        }
      `}</style>
    </>
  );
}

/* ── NAV OVERLAY ── */
interface NavOverlayProps {
  open: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}

function NavOverlay({ open, onClose, links }: NavOverlayProps) {
  const overlayStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    zIndex: 'calc(var(--z-nav) + 10)' as any,
    background: 'var(--obsidian)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 40,
    opacity: open ? 1 : 0,
    pointerEvents: open ? 'all' : 'none',
    transition: `opacity 0.6s var(--ease-ceremonial)`,
  };

  return (
    <div
      id="nav-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      style={overlayStyle}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Close navigation menu"
        style={{
          position: 'absolute',
          top: 24,
          right: 24,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--ivory-parchment)',
          fontSize: 28,
          lineHeight: 1,
          opacity: 0.6,
        }}
        onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
        onMouseLeave={e => (e.currentTarget.style.opacity = '0.6')}
      >
        ×
      </button>

      {/* Links */}
      {links.map((link, i) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onClose}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: 'clamp(32px, 8vw, 56px)',
            color: open ? 'var(--ivory-parchment)' : 'transparent',
            letterSpacing: '-0.01em',
            lineHeight: 1.2,
            textDecoration: 'none',
            opacity: open ? 1 : 0,
            transform: open ? 'translateY(0)' : 'translateY(20px)',
            transition: `
              opacity 0.6s var(--ease-heritage) ${0.1 * i}s,
              transform 0.6s var(--ease-heritage) ${0.1 * i}s,
              color var(--dur-hover) var(--ease-heritage)
            `,
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--estate-gold)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--ivory-parchment)')}
        >
          {link.label}
        </Link>
      ))}

      {/* Book a Tasting in overlay */}
      <Link
        href="/book-a-tasting"
        onClick={onClose}
        style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          fontSize: 11,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--estate-gold)',
          border: '1px solid rgba(201,168,76,0.45)',
          padding: '14px 28px',
          textDecoration: 'none',
          opacity: open ? 1 : 0,
          transition: `opacity 0.6s var(--ease-heritage) 0.5s`,
          marginTop: 16,
        }}
      >
        Book a Tasting
      </Link>
    </div>
  );
}