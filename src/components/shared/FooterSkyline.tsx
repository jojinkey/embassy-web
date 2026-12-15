// EMBASSY CATERING — src/components/shared/FooterSkyline.tsx
// The Delhi that existed when The Embassy opened in 1948, as one band along the
// foot of the footer: Qutub Minar, the Connaught Place colonnade, Humayun's Tomb,
// India Gate, Jama Masjid and the Red Fort's Lahori Gate, in that order.
//
// The artwork is an illustration rendered on a flat cream ground and keyed out from
// the four edges, so only the connected background outside the skyline is removed
// and every enclosed light area — the marble of the domes, the arcade openings —
// stays opaque. The band sits on the crimson ground with its baseline on the
// footer's bottom edge.
//
// Two artworks: the full run for wide screens, and a crop from Humayun's Tomb
// through Jama Masjid for narrow ones.
// Decorative only: aria-hidden, no link, no animation.
'use client';

import React from 'react';

export default function FooterSkyline() {
  return (
    <div className="footer-skyline" aria-hidden="true">
      <img
        className="footer-skyline__wide"
        src="/skyline/skyline-wide.webp"
        alt=""
        width={2200}
        height={841}
        decoding="async"
        loading="lazy"
      />
      <img
        className="footer-skyline__narrow"
        src="/skyline/skyline-narrow.webp"
        alt=""
        width={1000}
        height={720}
        decoding="async"
        loading="lazy"
      />
    </div>
  );
}
