'use client';

import React from 'react';
import Link from 'next/link';
import BrandMark from '../primitives/BrandMark';

const EXPLORE_LINKS = [
  { label: 'Legacy', href: '/legacy' },
  { label: 'Weddings', href: '/weddings' },
  { label: 'Events', href: '/events' },
  { label: 'Gastronomy', href: '/gastronomy' },
  { label: 'Journal', href: '/journal' },
  { label: 'Contact', href: '/contact' },
];

const footerLinkStyle: React.CSSProperties = {
  fontFamily: 'var(--font-body)',
  fontWeight: 400,
  fontSize: 13,
  letterSpacing: '0.06em',
  color: 'rgba(255,255,255,0.9)',
  textDecoration: 'none',
  display: 'block',
  transition: `color var(--dur-hover) var(--ease-heritage), transform var(--dur-hover) var(--ease-heritage)`,
  lineHeight: 1,
};

export default function Moment07Departure() {
  return (
    <footer
      id="moment-07-departure"
      className="section-red-white"
      aria-label="Site footer — The Embassy Catering"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.18)',
      }}
    >
      <div
        className="container"
        style={{
          padding: 'var(--space-4xl) var(--space-3xl) var(--space-3xl)',
          display: 'grid',
          gridTemplateColumns: '40% 60%',
          gap: 'var(--space-3xl)',
        }}
      >
        <div>
          <BrandMark variant="light" size="md" />

          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: 18,
              color: 'rgba(255,255,255,0.92)',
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

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--space-xl)',
          }}
        >
          <div aria-label="Explore pages">
            <h3
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: 9,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.65)',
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
                  onMouseEnter={e => {
                    e.currentTarget.style.color = '#FFFFFF';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.9)';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <address aria-label="Contact information" style={{ fontStyle: 'normal' }}>
            <h3
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: 9,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.65)',
                lineHeight: 1,
                marginBottom: 20,
              }}
            >
              Reach Us
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a href="tel:[PHONE]" style={footerLinkStyle}>
                [Phone Number]
              </a>
              <a
                href="https://wa.me/[WHATSAPP]"
                target="_blank"
                rel="noopener noreferrer"
                style={footerLinkStyle}
              >
                WhatsApp
              </a>
              <a href="mailto:[EMAIL]" style={footerLinkStyle}>
                [Email Address]
              </a>
            </div>
          </address>

          <div>
            <h3
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: 9,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.65)',
                lineHeight: 1,
                marginBottom: 20,
              }}
            >
              Location
            </h3>

            <p style={{ ...footerLinkStyle, lineHeight: 1.8, cursor: 'default' }}>
              Okhla Phase 1
              <br />
              New Delhi — 110020
              <br />
              Monday to Saturday
              <br />
              9:00 AM — 8:00 PM
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          #moment-07-departure .container {
            grid-template-columns: 1fr !important;
          }

          #moment-07-departure .container > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}