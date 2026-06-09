// EMBASSY CATERING — layout.tsx — Fixed: Google Fonts + PWA meta
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';

import '@/styles/variables.css';
import '@/styles/typography.css';
import './globals.css';

import CustomCursor from '@/components/ui/CustomCursor';

export const metadata: Metadata = {
  title: {
    template: '%s | The Embassy Catering — Since 1948',
    default: 'The Embassy Catering — Luxury Multi-Cuisine Catering Delhi NCR Since 1948',
  },
  description:
    "The Embassy Catering — Delhi's original luxury caterer since 1948. Award-winning, multi-cuisine catering for weddings, corporate, and diplomatic events across Delhi NCR.",
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Embassy Catering',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#B11226',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FoodEstablishment',
    name: 'The Embassy Catering',
    foundingDate: '1948',
    areaServed: 'Delhi NCR',
    servesCuisine: 'Multi-Cuisine',
  };

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* ── Google Fonts preconnect ── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* ── Google Fonts ACTUAL STYLESHEET — this was missing ── */}
        {/* Cormorant Garamond: display/headlines */}
        {/* Great Vibes: script/decorative */}
        {/* Jost: body/UI */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Great+Vibes&family=Jost:wght@200;300;400;500;600&display=swap"
          rel="stylesheet"
        />

        {/* ── PWA ── */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Embassy Catering" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta name="msapplication-TileColor" content="#B11226" />
        <meta name="msapplication-TileImage" content="/icons/icon-192.png" />

        {/* ── Structured data ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>

      <body>
        {children}
        <CustomCursor />

        {/* ── External scripts — after interactive so fonts load first ── */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/CustomEase.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/lenis/1.1.13/lenis.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://unpkg.com/@phosphor-icons/web"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}