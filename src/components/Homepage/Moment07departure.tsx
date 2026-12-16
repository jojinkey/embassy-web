// EMBASSY CATERING — src/components/Homepage/Moment07Departure.tsx — Optimized June 8, 2026
'use client';

import React from 'react';
import Link from 'next/link';
import BrandMark from '../primitives/BrandMark';
import FooterSkyline from '../shared/FooterSkyline';
import { WHATSAPP_URL } from '@/lib/whatsapp';
import { EMBASSY_OUTLETS, GROUP_ROOMS } from '@/lib/restaurants';

const EXPLORE_LINKS = [
  { label: 'Our Story', href: '/legacy' },
  { label: 'Weddings', href: '/weddings' },
  { label: 'Events', href: '/events' },
  { label: 'Menu', href: '/menu' },
  { label: 'Blogs', href: '/journal' },
  { label: 'Contact', href: '/contact' },
];

export default function Moment07Departure() {
  return (
    <>
      <footer
        id="moment-07-departure"
        className="section section-red-white"
        aria-label="Site footer — The Embassy Catering"
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.18)',
          position: 'relative',
          zIndex: 10,
        } as React.CSSProperties}
      >
        <div 
          className="container footer-grid"
          style={{ padding: 'var(--space-4xl) var(--space-xl) 0' } as React.CSSProperties}
        >
          {/* BRAND PANEL */}
          <div className="footer-brand-panel">
            <BrandMark variant="light" size="md" />

            <p
              className="type-editorial"
              style={{
                color: 'rgba(255, 255, 255, 0.92)',
                marginTop: 'var(--space-2xl)',
                maxWidth: '300px',
              } as React.CSSProperties}
            >
              Delhi's original luxury caterer.
              <br />
              Generations served. Standards unchanged.
            </p>

            <p className="footer-blurb">
              Luxury multi-cuisine caterer since 1948. 25,000+ weddings, 50+ cuisines,
              6,000+ dishes. Weddings, corporate and diplomatic events across Delhi NCR.
            </p>
          </div>

          {/* NAVIGATION LINKS GRID */}
          <div className="footer-links-grid">
            
            {/* EXPLORE */}
            <div aria-label="Explore pages">
              <h3 
                className="type-eyebrow"
                style={{ color: 'rgba(255, 255, 255, 0.65)', marginBottom: 'var(--space-md)' } as React.CSSProperties}
              >
                Explore
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' } as React.CSSProperties}>
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="footer-link underline-draw"
                      style={{ color: 'rgba(255, 255, 255, 0.9)' } as React.CSSProperties}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ROOMS */}
            <div aria-label="Our rooms">
              <h3
                className="type-eyebrow"
                style={{ color: 'rgba(255, 255, 255, 0.65)', marginBottom: 'var(--space-md)' } as React.CSSProperties}
              >
                Our Rooms
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' } as React.CSSProperties}>
                {EMBASSY_OUTLETS.map((outlet) => (
                  <li key={outlet.id}>
                    <Link
                      href="/restaurants/embassy#rooms"
                      className="footer-link underline-draw"
                      style={{ color: 'rgba(255, 255, 255, 0.9)' } as React.CSSProperties}
                    >
                      {outlet.name}
                    </Link>
                    <span className="footer-sub">{outlet.eyebrow}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* THE GROUP */}
            <div aria-label="The group's other rooms">
              <h3
                className="type-eyebrow"
                style={{ color: 'rgba(255, 255, 255, 0.65)', marginBottom: 'var(--space-md)' } as React.CSSProperties}
              >
                The Group
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' } as React.CSSProperties}>
                {GROUP_ROOMS.map((room) => (
                  <li key={room.name}>
                    <a
                      href={room.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link underline-draw"
                      style={{ color: 'rgba(255, 255, 255, 0.9)' } as React.CSSProperties}
                    >
                      {room.name}
                    </a>
                    <span className="footer-sub">{room.location}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT */}
            <address aria-label="Contact information" style={{ fontStyle: 'normal' } as React.CSSProperties}>
              <h3 
                className="type-eyebrow"
                style={{ color: 'rgba(255, 255, 255, 0.65)', marginBottom: 'var(--space-md)' } as React.CSSProperties}
              >
                Reach Us
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' } as React.CSSProperties}>
                <a href="tel:+918448496874" className="footer-link underline-draw" style={{ color: 'rgba(255, 255, 255, 0.9)' } as React.CSSProperties}>
                  +91 84484 96874
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link underline-draw"
                  style={{ color: 'rgba(255, 255, 255, 0.9)' } as React.CSSProperties}
                >
                  WhatsApp Enquiry
                </a>
                <a href="mailto:events@embassycatering.in" className="footer-link underline-draw" style={{ color: 'rgba(255, 255, 255, 0.9)' } as React.CSSProperties}>
                  events@embassycatering.in
                </a>
                <div className="footer-social">
                  <a href="https://www.instagram.com/embassycatering" target="_blank" rel="noopener noreferrer" className="footer-link underline-draw">
                    Instagram
                  </a>
                  <a href="https://www.facebook.com/embassycatering" target="_blank" rel="noopener noreferrer" className="footer-link underline-draw">
                    Facebook
                  </a>
                </div>
                <p className="footer-address">
                  D-100, Udyog Vihar, Phase -V
                  <span className="footer-hours">Monday to Saturday &middot; 9:00 AM &mdash; 8:00 PM</span>
                </p>
              </div>
            </address>


          </div>
        </div>

        {/* BASE ROW — the house line and the group's other rooms */}
        <div className="container footer-base">
          <p className="footer-base__note">
            &copy; {new Date().getFullYear()} The Embassy Catering
          </p>
          <p className="footer-base__note">New Delhi &middot; Gurugram &middot; Dehradun</p>
        </div>

        {/* THE CITY THE RESTAURANT OPENED INTO — decorative band, aria-hidden */}
        <FooterSkyline />
      </footer>

      {/* REACT-SAFE STYLESHEET (Handles structural layout & link interactions) */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .footer-grid {
              display: grid;
              grid-template-columns: 25% minmax(0, 1fr);
              gap: var(--space-3xl);
              align-items: stretch;
            }

            /* the brand column holds its own height instead of floating at the top */
            .footer-brand-panel {
              display: flex;
              flex-direction: column;
              height: 100%;
            }
            .footer-brand-panel .type-editorial {
              font-size: clamp(21px, 1.7vw, 26px);
              line-height: 1.35;
            }
            .footer-blurb { margin-top: auto; }

            .footer-blurb {
              font-family: var(--font-body);
              font-size: 14px;
              line-height: 1.75;
              letter-spacing: 0.03em;
              color: rgba(255, 255, 255, 0.72);
              padding-top: var(--space-xl);
              max-width: 340px;
            }

            .footer-social {
              display: flex;
              gap: var(--space-lg);
              margin-top: var(--space-sm);
            }

            .footer-sub {
              display: block;
              font-family: var(--font-body);
              font-size: 12px;
              letter-spacing: 0.06em;
              color: rgba(255, 255, 255, 0.55);
              margin-top: 2px;
            }

            .footer-address {
              font-family: var(--font-body);
              font-size: 14px;
              line-height: 1.8;
              letter-spacing: 0.06em;
              color: rgba(255, 255, 255, 0.9);
              margin: var(--space-sm) 0 0;
            }

            .footer-hours {
              display: block;
              margin-top: 4px;
              color: rgba(255, 255, 255, 0.62);
            }

            .footer-base {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: var(--space-lg);
              padding: var(--space-lg) var(--space-xl) 0;
              margin-top: var(--space-xl);
              border-top: 1px solid rgba(255, 255, 255, 0.14);
            }

            .footer-base__note {
              font-family: var(--font-body);
              font-size: 12px;
              letter-spacing: 0.08em;
              color: rgba(255, 255, 255, 0.62);
              margin: 0;
            }

            .footer-base__group {
              display: flex;
              gap: var(--space-lg);
            }

            /* a single hairline between the mark and the columns, not a boxed card */
            .footer-links-grid {
              border-left: 1px solid rgba(255, 255, 255, 0.14);
              padding-left: var(--space-3xl);
            }

            #moment-07-departure { padding-bottom: 0 !important; }
            .footer-skyline {
              position: relative;
              z-index: 1;
              margin-top: 0;
              line-height: 0;
              pointer-events: none;
            }
            .footer-skyline { display: flex; justify-content: center; align-items: flex-end; }
            .footer-skyline img { display: block; width: min(100%, 1680px); height: auto; }
            .footer-skyline .footer-skyline__narrow { width: 100%; height: auto; }
            .footer-skyline .footer-skyline__wide { display: block; }
            .footer-skyline .footer-skyline__narrow { display: none; }

            .footer-links-grid {
              display: grid;
              grid-template-columns: repeat(4, minmax(0, 1fr));
              gap: var(--space-xl);
              align-content: start;
              overflow-wrap: break-word;
              min-width: 0;
            }
            .footer-links-grid h3 { font-size: 12px; letter-spacing: 0.16em; margin-bottom: var(--space-lg) !important; }

            .footer-links-grid > * { min-width: 0; }

            /* GPU-Accelerated Link Hover State */
            .footer-link {
              font-family: var(--font-body);
              font-weight: 400;
              font-size: 15px;
              line-height: 1.9;
              letter-spacing: 0.04em;
              text-decoration: none;
              display: inline-block;
              transition: color var(--dur-hover) var(--ease-heritage), transform var(--dur-hover) var(--ease-heritage);
              will-change: transform, color;
            }

            .footer-link:hover {
              color: var(--color-white) !important;
              transform: translateX(4px);
            }

            @media (max-width: 1100px) {
              .footer-grid { grid-template-columns: 34% minmax(0, 1fr); }
              .footer-links-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: var(--space-xl) var(--space-lg);
              }
            }

            @media (max-width: 900px) {
              .footer-grid {
                grid-template-columns: 1fr;
                gap: var(--space-4xl);
              }

              .footer-links-grid {
                border-left: 0;
                padding-left: 0;
              }

              .footer-brand-panel {
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
              }

              .footer-links-grid {
                grid-template-columns: 1fr 1fr;
              }
            }

            @media (max-width: 700px) {
              /* fewer monuments, larger: crop to Humayun's Tomb through Jama Masjid */
              .footer-skyline .footer-skyline__wide { display: none; }
              .footer-skyline .footer-skyline__narrow { display: block; }
            }

            @media (max-width: 600px) {
              .footer-social { justify-content: center; }
              .footer-sub {
              display: block;
              font-family: var(--font-body);
              font-size: 11px;
              letter-spacing: 0.06em;
              color: rgba(255, 255, 255, 0.55);
              margin-top: 2px;
            }

            .footer-address {
              font-family: var(--font-body);
              font-size: 13px;
              line-height: 1.8;
              letter-spacing: 0.06em;
              color: rgba(255, 255, 255, 0.9);
              margin: var(--space-sm) 0 0;
            }

            .footer-hours {
              display: block;
              margin-top: 4px;
              color: rgba(255, 255, 255, 0.62);
            }

            .footer-base {
                flex-direction: column;
                align-items: center;
                text-align: center;
                gap: var(--space-sm);
              }
              .footer-links-grid {
                grid-template-columns: 1fr;
                gap: var(--space-3xl);
                text-align: center;
              }

              .footer-links-grid ul {
                align-items: center;
              }
            }
          `,
        }}
      />
    </>
  );
}