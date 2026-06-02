'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import BrandMark from './BrandMark';

const NAV_LINKS = [
  { label: 'Legacy', href: '/legacy' },
  { label: 'Weddings', href: '/weddings' },
  { label: 'Events', href: '/events' },
  { label: 'Gastronomy', href: '/gastronomy' },
  { label: 'Journal', href: '/journal' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [logoSettled, setLogoSettled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLogoSettled(true);
    }, 1700);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = overlayOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [overlayOpen]);

  return (
    <>
      <nav
        aria-label="Main navigation"
        className="main-navigation"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,

          zIndex: 100,

          height: 82,

          display: 'flex',
          alignItems: 'center',

          padding: '0 34px',

          background: '#B11226',

          borderBottom: '1px solid rgba(255,255,255,0.10)',

          boxShadow: scrolled
            ? '0 10px 32px rgba(0,0,0,0.18)'
            : '0 4px 18px rgba(0,0,0,0.08)',

          transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        {/* LOGO */}
        <Link
          href="/"
          aria-label="Home"
          style={{
            position: 'absolute',

            top: '50%',

            left: logoSettled ? '18px' : '50%',

            transform: logoSettled
              ? 'translateY(-50%) scale(0.88)'
              : 'translate(-50%, -50%) scale(1.08)',

            transformOrigin: 'center',

            textDecoration: 'none',

            zIndex: 20,

            transition:
              'left 1.2s cubic-bezier(0.16,1,0.3,1), transform 1.2s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <BrandMark variant="dark" size="sm" />
        </Link>

        {/* DESKTOP NAV */}
        <div
          role="list"
          style={{
            flex: 1,

            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            gap: 54,

            paddingLeft: 180,

            opacity: logoSettled ? 1 : 0,

            transform: logoSettled
              ? 'translateY(0)'
              : 'translateY(10px)',

            transition:
              'opacity 0.8s ease 0.7s, transform 0.8s ease 0.7s',
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-desktop-link"
              style={{
                fontFamily: 'var(--font-body)',

                fontWeight: 500,

                fontSize: 11,

                letterSpacing: '0.24em',

                textTransform: 'uppercase',

                color: '#FFFFFF',

                opacity: 0.92,

                textDecoration: 'none',

                transition:
                  'all 0.35s cubic-bezier(0.16,1,0.3,1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '1';
                e.currentTarget.style.transform =
                  'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '0.92';
                e.currentTarget.style.transform =
                  'translateY(0)';
              }}
            >
              {link.label}
            </Link>
          ))}

          {/* BRAND INTELLIGENCE BUTTON */}
          <Link
            href="/embassy_catering_brand_intelligence.html"
            target="_blank"
            className="brand-intelligence-btn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',

              height: 46,

              padding: '0 26px',

              borderRadius: 999,

              background: '#8B0000',

              border: '1px solid rgba(255,255,255,0.12)',

              color: '#FFFFFF',

              textDecoration: 'none',

              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: 10,

              letterSpacing: '0.18em',
              textTransform: 'uppercase',

              transition:
                'all 0.35s cubic-bezier(0.16,1,0.3,1)',

              boxShadow:
                '0 10px 24px rgba(0,0,0,0.18)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                'translateY(-2px) scale(1.02)';

              e.currentTarget.style.background =
                '#980014';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                'translateY(0) scale(1)';

              e.currentTarget.style.background =
                '#8B0000';
            }}
          >
            Brand Intelligence
          </Link>
        </div>

        {/* MOBILE MENU */}
        <button
          onClick={() => setOverlayOpen(true)}
          className="nav-hamburger"
          style={{
            background: 'none',
            border: 'none',

            display: 'flex',
            flexDirection: 'column',

            gap: 5,

            padding: 8,

            marginLeft: 'auto',

            opacity: logoSettled ? 1 : 0,
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 24,
                height: 1,

                background: '#FFFFFF',

                display: 'block',
              }}
            />
          ))}
        </button>
      </nav>

      <NavOverlay
        open={overlayOpen}
        onClose={() => setOverlayOpen(false)}
        links={NAV_LINKS}
      />

      <style jsx>{`
        @media (max-width: 1100px) {
          .brand-intelligence-btn {
            display: none !important;
          }
        }

        @media (min-width: 900px) {
          .nav-hamburger {
            display: none !important;
          }
        }

        @media (max-width: 899px) {
          nav {
            height: 76px !important;
            padding: 0 18px !important;
          }

          .nav-desktop-link {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}

function NavOverlay({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,

        zIndex: 200,

        background: '#B11226',

        display: 'flex',
        flexDirection: 'column',

        justifyContent: 'center',
        alignItems: 'center',

        gap: 40,

        opacity: open ? 1 : 0,

        pointerEvents: open ? 'all' : 'none',

        transition: 'opacity 0.6s ease',
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 24,
          right: 24,

          background: 'none',
          border: 'none',

          color: '#FFFFFF',

          fontSize: 34,

          cursor: 'pointer',
        }}
      >
        ×
      </button>

      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onClose}
          style={{
            fontFamily: 'var(--font-display)',

            fontSize: '48px',

            color: '#FFFFFF',

            textDecoration: 'none',
          }}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}