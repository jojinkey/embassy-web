// EMBASSY CATERING — src/app/layout.tsx — Optimized June 15, 2026
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import PWARegistrar from '@/components/ui/PWARegistrar'; 
import PWAInstallPrompt from '@/components/ui/PWAInstallPrompt';
import '@/styles/variables.css';
import '@/styles/typography.css';
import './globals.css';

import CustomCursor from '@/components/ui/CustomCursor';

export const metadata: Metadata = {
  // FIXED: Added metadataBase configuration to cleanly resolve production asset paths
  metadataBase: new URL('https://embassy-catering.netlify.app'),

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
  
  keywords: [
    'luxury catering Delhi', 'wedding caterer Delhi NCR', 'embassy catering since 1948',
    'multi-cuisine catering Delhi', 'corporate event catering Delhi', 'diplomatic catering India',
    'best caterer Delhi', 'catering for 2000 guests Delhi', 'royal cuisine catering'
  ],
  
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://embassy-catering.netlify.app',
    siteName: 'The Embassy Catering',
    title: 'The Embassy Catering — Luxury Catering Delhi NCR Since 1948',
    description: "Delhi's original luxury caterer since 1948. Award-winning multi-cuisine catering for weddings, corporate, and diplomatic events across Delhi NCR.",
    images: [
      {
        url: '/assets/hero-bg-poster.webp',
        width: 1200,
        height: 630,
        alt: 'The Embassy Catering — Heritage luxury catering since 1948',
      },
    ],
  },
  
  twitter: {
    card: 'summary_large_image',
    title: 'The Embassy Catering — Luxury Catering Delhi NCR Since 1948',
    description: "Delhi's original luxury caterer since 1948.",
    images: ['/assets/hero-bg-poster.webp'],
  },
  
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  alternates: {
    canonical: 'https://embassy-catering.netlify.app',
  },
  
  verification: {
    google: 'REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_TOKEN',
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
    '@graph': [
      {
        '@type': 'FoodEstablishment',
        '@id': 'https://embassy-catering.netlify.app/#organization',
        name: 'The Embassy Catering',
        foundingDate: '1948',
        description: "Delhi NCR's original luxury caterer since 1948. Multi-cuisine catering for weddings, corporate events, and diplomatic banquets.",
        areaServed: {
          '@type': 'GeoCircle',
          geoMidpoint: { '@type': 'GeoCoordinates', latitude: 28.6139, longitude: 77.2090 },
          geoRadius: '100000'
        },
        servesCuisine: ['North Indian', 'Mughlai', 'Continental', 'Chinese', 'Mediterranean', 'Multi-Cuisine'],
        priceRange: '₹₹₹₹',
        address: {
          '@type': 'PostalAddress',
          addressRegion: 'Delhi NCR',
          addressCountry: 'IN',
        },
        url: 'https://embassy-catering.netlify.app',
        logo: {
          '@type': 'ImageObject',
          url: 'https://embassy-catering.netlify.app/assets/embassy-logo.png',
        },
        sameAs: [
          'https://www.instagram.com/embassycatering',
          'https://www.facebook.com/embassycatering',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://embassy-catering.netlify.app/#website',
        url: 'https://embassy-catering.netlify.app',
        name: 'The Embassy Catering',
        description: 'Luxury multi-cuisine catering Delhi NCR since 1948',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://embassy-catering.netlify.app/journal?q={search_term_string}',
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Great+Vibes&family=Jost:wght@200;300;400;500;600&display=swap"
          rel="stylesheet"
        />

        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Embassy Catering" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta name="msapplication-TileColor" content="#B11226" />
        <meta name="msapplication-TileImage" content="/icons/icon-192.png" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>

      <body>
        <PWARegistrar />
        <PWAInstallPrompt />
        {children}
        <CustomCursor />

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