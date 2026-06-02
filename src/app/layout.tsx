import type { Metadata, Viewport } from 'next';
import Script from 'next/script';

import '@/styles/variables.css';
import '@/styles/typography.css';
import './globals.css';

import CustomCursor from '@/components/ui/CustomCursor';

export const metadata: Metadata = {
  title: {
    template: '%s | The Embassy Catering — Since 1948',
    default:
      'The Embassy Catering — Luxury Multi-Cuisine Catering Delhi NCR Since 1948',
  },
  description:
    "The Embassy Catering — Delhi's original luxury caterer since 1948. Award-winning, multi-cuisine catering for weddings, corporate, and diplomatic events across Delhi NCR.",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#B11226',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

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

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      </head>

      <body>
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}