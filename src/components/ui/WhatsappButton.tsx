'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Pages where WhatsApp button is hidden (avoid duplicate CTAs)
const HIDDEN_PATHS = ['/contact', '/book-a-tasting'];

/**
 * WhatsAppButton — persistent across all pages.
 * Discreet, gold-bordered. Not a screaming bubble.
 *
 * Visibility rules (Phase 2 spec):
 *   - Hidden during hero entrance animation (first 4 seconds on homepage)
 *   - Hidden on /contact and /book-a-tasting
 *   - Visible on all other pages after entrance completes
 */
export default function WhatsAppButton() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [tooltipVisible, setTooltipVisible] = useState(false);

  useEffect(() => {
    const isHiddenPath = HIDDEN_PATHS.includes(pathname);
    if (isHiddenPath) {
      setVisible(false);
      return;
    }

    // On homepage, wait 4s for hero entrance to complete
    if (pathname === '/') {
      const timer = setTimeout(() => setVisible(true), 4200);
      return () => clearTimeout(timer);
    }

    setVisible(true);
  }, [pathname]);

  if (!visible) return null;

  // TODO: Replace [WHATSAPP_NUMBER] with actual number (e.g. 919876543210)
  const WHATSAPP_NUMBER = '[WHATSAPP_NUMBER]';
  const WHATSAPP_MESSAGE = encodeURIComponent(
    'Hello — I would like to enquire about an event.'
  );

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 32,
        right: 32,
        zIndex: 'calc(var(--z-nav) - 10)' as any,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 8,
      }}
    >
      {/* Tooltip */}
      {tooltipVisible && (
        <div
          role="tooltip"
          style={{
            background: 'var(--ivory-parchment)',
            color: 'var(--ink-black)',
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            fontSize: 13,
            lineHeight: 1.5,
            padding: '10px 14px',
            maxWidth: 240,
            textAlign: 'left',
            opacity: tooltipVisible ? 1 : 0,
            transition: `opacity 0.3s var(--ease-heritage)`,
            pointerEvents: 'none',
          }}
        >
          We respond on WhatsApp within minutes during business hours.
        </div>
      )}

      {/* Button */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        onMouseEnter={() => setTooltipVisible(true)}
        onMouseLeave={() => setTooltipVisible(false)}
        onClick={() => {
          // GA4 event — Phase 2 spec
          if (typeof window !== 'undefined' && (window as any).gtag) {
            (window as any).gtag('event', 'whatsapp_clicked', {
              event_category: 'engagement',
              event_label: pathname,
            });
          }
        }}
        style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          background: 'rgba(8,8,8,0.85)',
          border: '1px solid var(--estate-gold)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textDecoration: 'none',
          transition: `
            border-width var(--dur-hover) var(--ease-heritage),
            transform var(--dur-hover) var(--ease-heritage)
          `,
          backdropFilter: 'blur(8px)',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLAnchorElement;
          el.style.borderWidth = '2px';
          el.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLAnchorElement;
          el.style.borderWidth = '1px';
          el.style.transform = 'scale(1)';
        }}
      >
        {/* WhatsApp icon — SVG */}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ color: 'var(--estate-gold)' }}
        >
          <path
            d="M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.1 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652C8.119 23.348 10.065 23.8 12.043 23.8c6.582 0 11.941-5.334 11.943-11.894.001-3.177-1.24-6.165-3.466-8.457zM12.045 21.784c-1.784 0-3.532-.479-5.057-1.38l-.363-.214-3.76.98.999-3.648-.237-.374a9.862 9.862 0 01-1.516-5.294c.003-5.45 4.436-9.884 9.89-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.892 6.993c-.003 5.45-4.437 9.884-9.836 9.884zm5.42-7.399c-.297-.148-1.758-.867-2.031-.967-.272-.099-.47-.148-.669.148-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.445-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.148.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  );
}