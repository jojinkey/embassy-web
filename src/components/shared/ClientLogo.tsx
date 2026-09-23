import React from 'react';

const LOGO_FILES: Record<string, string> = {
  'Nestlé': '/logos/nestle.jpg',
  'World Bank': '/logos/world-bank.jpg',
  'LG': '/logos/lg.svg',
  'Porsche': '/logos/porsche.svg',
};

export default function ClientLogo({ name }: { name: string }) {
  const src = LOGO_FILES[name];

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        loading="lazy"
        style={{
          maxWidth: '100%',
          maxHeight: '44px',
          objectFit: 'contain',
          mixBlendMode: 'multiply',
          opacity: 0.85,
        }}
      />
    );
  }

  return (
    <span
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: name.length > 14 ? '10px' : '12px',
        fontWeight: 600,
        color: 'rgba(26,26,26,0.55)',
        textAlign: 'center',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        lineHeight: 1.3,
      }}
    >
      {name}
    </span>
  );
}
