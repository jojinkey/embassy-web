'use client';

import React from 'react';
import Link from 'next/link';
import BrandMark from '../primitives/BrandMark';

const EXPLORE_LINKS = [
  { label: 'Legacy',     href: '/legacy' },
  { label: 'Weddings',   href: '/weddings' },
  { label: 'Events',     href: '/events' },
  { label: 'Gastronomy', href: '/gastronomy' },
  { label: 'Journal',    href: '/journal' },
  { label: 'Contact',    href: '/contact' },
];

const AWARD_SEALS = [
  { label: 'Brand Icon Award — Best Caterer Delhi NCR' },
  { label: 'Times Food Award — Embassy Restaurant' },
  { label: 'Times Food Award — Kampai' },
];

const footerLinkStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 400,
  fontSize: 13,
  letterSpacing: '0.06em',
  color: 'rgba(250,247,242,0.65)',
  textDecoration: 'none',
  display: 'block',
  transition: `color var(--dur-hover) var(--ease-heritage)`,
  lineHeight: 1,
};

/**
 * Moment 07 — THE DEPARTURE (Footer)
 * Minimal. Dignified. The visitor's last impression.
 */
export default function Moment07Departure() {
  return (
    <footer
      id="moment-07-departure"
      aria-label="Site footer — The Embassy Catering"
      style={{
        background: 'var(--obsidian)',
        borderTop: '1px solid rgba(201,168,76,0.08)',
      }}
    >
      {/* ── TOP BAND ── */}
      <div
        className="container"
        style={{
          padding: 'var(--space-4xl) var(--space-3xl) var(--space-3xl)',
          display: 'grid',
          gridTemplateColumns: '40% 60%',
          gap: 'var(--space-3xl)',
        }}
      >
        {/* LEFT: Brand identity */}
        <div>
          <BrandMark variant="light" size="md" />

          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: 18,
              color: 'rgba(250,247,242,0.55)',
              lineHeight: 1.7,
              marginTop: 40,
              maxWidth: 300,
            }}
          >
            Delhi's original luxury caterer.
            <br />
            Generations served. Standards unchanged.
          </p>
        </div>

        {/* RIGHT: Three sub-columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--space-xl)',
          }}
        >
          {/* EXPLORE */}
          <nav aria-label="Explore pages">
            <h3
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: 9,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'var(--estate-gold)',
                lineHeight: 1,
                marginBottom: 20,
              }}
            >
              Explore
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {EXPLORE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={footerLinkStyle}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--estate-gold)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,247,242,0.65)')}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* REACH US */}
          <address aria-label="Contact information" style={{ fontStyle: 'normal' }}>
            <h3
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: 9,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'var(--estate-gold)',
                lineHeight: 1,
                marginBottom: 20,
              }}
            >
              Reach Us
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {/* TODO: Replace [phone] [whatsapp] [email] with actual values */}
              <a
                href="tel:[PHONE]"
                style={footerLinkStyle}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--estate-gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,247,242,0.65)')}
              >
                [Phone Number]
              </a>
              <a
                href="https://wa.me/[WHATSAPP]?text=Hello%20%E2%80%94%20I%20would%20like%20to%20enquire%20about%20an%20event."
                target="_blank"
                rel="noopener noreferrer"
                style={footerLinkStyle}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--estate-gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,247,242,0.65)')}
              >
                WhatsApp
              </a>
              <a
                href="mailto:[EMAIL]"
                style={footerLinkStyle}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--estate-gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,247,242,0.65)')}
              >
                [Email Address]
              </a>
            </div>
          </address>

          {/* LOCATION */}
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: 9,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'var(--estate-gold)',
                lineHeight: 1,
                marginBottom: 20,
              }}
            >
              Location
            </h3>
            <p
              style={{
                ...footerLinkStyle,
                lineHeight: 1.8,
                cursor: 'default',
              }}
            >
              Okhla Phase 1<br />
              New Delhi — 110020<br />
              Monday to Saturday<br />
              9:00 AM — 8:00 PM
            </p>
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAND ── */}
      <div
        className="container"
        style={{
          borderTop: '1px solid rgba(201,168,76,0.15)',
          padding: 'var(--space-lg) var(--space-3xl)',
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          gap: 'var(--space-lg)',
        }}
      >
        {/* Left: Copyright */}
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            fontSize: 10,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(250,247,242,0.4)',
          }}
        >
          © 2026 The Embassy Catering · Est. 1948
        </span>

        {/* Centre: Award seals — minimal gold outlines */}
        <div
          style={{ display: 'flex', gap: 16, alignItems: 'center' }}
          aria-label="Awards received"
        >
          {AWARD_SEALS.map((seal) => (
            <div
              key={seal.label}
              title={seal.label}
              aria-label={seal.label}
              style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                border: '1px solid rgba(201,168,76,0.40)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  fontSize: 8,
                  color: 'rgba(201,168,76,0.60)',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  letterSpacing: 0,
                }}
                aria-hidden="true"
              >
                ✦
              </span>
            </div>
          ))}
        </div>

        {/* Right: Design credit */}
        <a
          href="https://digitalbytesolutions.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            fontSize: 10,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(250,247,242,0.4)',
            textDecoration: 'none',
            textAlign: 'right',
            transition: `color var(--dur-hover) var(--ease-heritage)`,
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--estate-gold)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(250,247,242,0.4)')}
        >
          Designed by Digital Byte Solutions
        </a>
      </div>

      {/* Responsive */}
      <style jsx>{`
        @media (max-width: 900px) {
          #moment-07-departure .container:first-child {
            grid-template-columns: 1fr !important;
          }
          #moment-07-departure .container:first-child > div:last-child {
            grid-template-columns: 1fr 1fr !important;
          }
          #moment-07-departure .container:last-child {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          #moment-07-departure .container:last-child > a {
            text-align: center !important;
          }
        }
      `}</style>
    </footer>
  );
}