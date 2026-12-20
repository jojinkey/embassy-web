'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import LeadCaptureModal from './LeadCaptureModal';

export default function FloatingContactCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [docked, setDocked] = useState(false);
  const pathname = usePathname();
  const onRestaurants =
    pathname === '/restaurants' || (pathname?.startsWith('/restaurants/') ?? false);
  // Always shown on the restaurant pages, so the way back to Catering is in reach.
  const showSwitch = docked || onRestaurants;

  useEffect(() => {
    const update = () => setDocked(window.scrollY > window.innerHeight * 0.85);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  useEffect(() => {
    if (showSwitch) document.body.dataset.ctaDocked = 'true';
    else delete document.body.dataset.ctaDocked;
    return () => {
      delete document.body.dataset.ctaDocked;
    };
  }, [showSwitch]);

  return (
    <>
      {showSwitch && (
        <motion.nav
          className="brand-switch"
          aria-label="Switch between Catering and Our Legacy"
          initial={{ y: -30, x: '-50%', opacity: 0 }}
          animate={{ y: 0, x: '-50%', opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        >
          <span className="brand-switch-thumb" data-side={onRestaurants ? 'right' : 'left'} aria-hidden="true" />
          <Link href="/" className="brand-switch-option" aria-current={!onRestaurants ? 'true' : undefined}>
            Catering
          </Link>
          <Link href="/restaurants" className="brand-switch-option" aria-current={onRestaurants ? 'true' : undefined}>
            Our Legacy
          </Link>
        </motion.nav>
      )}

      <motion.button
        className="fcta glass-btn"
        data-tone="light"
        initial={{ y: 100, opacity: 0, scale: 0.8 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 1.5 }}
        onClick={() => setIsModalOpen(true)}
        aria-label="Get in touch with us"
      >
        Get In Touch
      </motion.button>

      <LeadCaptureModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <style dangerouslySetInnerHTML={{ __html: `
        /* The glass layer's base rule sets position:relative on every .glass-btn,
           which took this pill out of the viewport and parked it at the end of the
           document. Doubled class restores fixed, and wins on document order. */
        .fcta.fcta {
          position: fixed;
          bottom: 36px;
          right: 110px;
          z-index: 100;
          background: linear-gradient(135deg, var(--color-gold) 0%, #ffdf7a 50%, var(--color-gold) 100%);
          background-size: 200% 100%;
          color: var(--color-primary);
          border: 2px solid rgba(255, 255, 255, 0.4);
          padding: 20px 44px;
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          border-radius: 999px;
          cursor: pointer;
          white-space: nowrap;
          box-shadow: 0 12px 40px rgba(201, 168, 76, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.5);
          
        }
        .fcta:hover {
          box-shadow: 0 16px 56px rgba(201, 168, 76, 0.7), inset 0 2px 4px rgba(255, 255, 255, 0.6);
          filter: brightness(1.06);
        }
        /* It floats over whatever is beneath it, so the frosted fill is stronger
           than the flat-ground tint and the ink label holds on any ground. The
           tone selector matches the glass rule's weight and this sheet comes later. */
        .fcta.fcta[data-tone='light'] {
          background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.86), rgba(255, 255, 255, 0.74));
        }
        .brand-switch {
          position: fixed;
          top: 20px;
          left: 50%;
          z-index: 205;
          display: grid;
          grid-template-columns: 1fr 1fr;
          padding: 4px;
          border-radius: 999px;
          background: rgba(60, 4, 10, 0.55);
          border: 1px solid rgba(255, 255, 255, 0.28);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
        .brand-switch-thumb {
          position: absolute;
          top: 4px;
          bottom: 4px;
          left: 4px;
          width: calc(50% - 4px);
          border-radius: 999px;
          background: #fff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
          transition: transform 0.45s var(--ease-embassy);
        }
        .brand-switch-thumb[data-side='right'] { transform: translateX(100%); }
        .brand-switch-option {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 34px;
          padding: 0 20px;
          border-radius: 999px;
          font-family: var(--font-body);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-decoration: none;
          white-space: nowrap;
          color: #fff;
          transition: color 0.3s ease;
        }
        .brand-switch-option[aria-current='true'] { color: var(--color-primary); }
        .brand-switch-option:focus-visible { outline: 2px solid var(--color-gold); outline-offset: 1px; }
        /* Not enough room beside the nav links: sit just under the header instead. */
        @media (min-width: 900px) and (max-width: 1399px) {
          .brand-switch { top: 92px; }
        }
        @media (max-width: 899px) {
          .brand-switch { top: 86px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .brand-switch-thumb { transition: none; }
        }

        @keyframes shimmer-bg {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        @keyframes cta-pulse-gold {
          0% { box-shadow: 0 0 0 0 rgba(201, 168, 76, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.5); }
          70% { box-shadow: 0 0 0 20px rgba(201, 168, 76, 0), inset 0 2px 4px rgba(255, 255, 255, 0.5); }
          100% { box-shadow: 0 0 0 0 rgba(201, 168, 76, 0), inset 0 2px 4px rgba(255, 255, 255, 0.5); }
        }

        @media (max-width: 899px) {
          .fcta.fcta { bottom: 24px; right: 80px; padding: 16px 28px; font-size: 11px; }
          /* It floats over whatever is beneath it, so the frosted fill is stronger
           than the flat-ground tint and the ink label holds on any ground. The
           tone selector matches the glass rule's weight and this sheet comes later. */
        .fcta.fcta[data-tone='light'] {
          background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.86), rgba(255, 255, 255, 0.74));
        }
        }
      `}} />
    </>
  );
}
