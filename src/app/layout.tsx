import type { Metadata, Viewport } from 'next';
import '@/styles/variables.css';
import '@/styles/typography.css';
import './globals.css';

export const metadata: Metadata = {
  title: {
    template: '%s | The Embassy Catering — Since 1948',
    default: 'The Embassy Catering — Luxury Multi-Cuisine Catering Delhi NCR Since 1948',
  },
  description:
    "The Embassy Catering — Delhi's original luxury caterer since 1948. Award-winning, multi-cuisine catering for weddings, corporate, and diplomatic events across Delhi NCR.",
  keywords: [
    'luxury catering Delhi NCR',
    'wedding caterer Delhi',
    'Embassy Catering 1948',
    'Connaught Place restaurant history',
    'best caterer Delhi',
    'multi-cuisine catering Delhi',
  ],
  authors: [{ name: 'The Embassy Catering', url: 'https://theembassycatering.com' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://theembassycatering.com',
    siteName: 'The Embassy Catering',
    title: 'The Embassy Catering — Luxury Catering Delhi NCR Since 1948',
    description:
      "Delhi's original luxury caterer since 1948. Ten million guests served. One standard maintained.",
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'The Embassy Catering — Since 1948',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Embassy Catering — Since 1948',
    description:
      "Delhi's original luxury caterer. Weddings, corporate, diplomatic events. Since 1948.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080808',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Preconnect for Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* GSAP — load order matters per Phase 0 spec */}
        <script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
          defer
        />
        <script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"
          defer
        />
        <script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/CustomEase.min.js"
          defer
        />
        <script
          src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/SplitText.min.js"
          defer
        />
        {/* Lenis smooth scroll */}
        <script
          src="https://cdnjs.cloudflare.com/ajax/libs/lenis/1.1.13/lenis.min.js"
          defer
        />
        {/* Phosphor Icons */}
        <script src="https://unpkg.com/@phosphor-icons/web" async />

        {/* LocalBusiness Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FoodEstablishment',
              name: 'The Embassy Catering',
              foundingDate: '1948',
              description:
                "Delhi's original luxury caterer. Multi-cuisine catering for weddings, corporate, and diplomatic events since 1948.",
              url: 'https://theembassycatering.com',
              telephone: '[PHONE]',
              email: '[EMAIL]',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Okhla Phase 1',
                addressLocality: 'New Delhi',
                postalCode: '110020',
                addressCountry: 'IN',
              },
              openingHours: 'Mo-Sa 09:00-20:00',
              servesCuisine: ['North Indian', 'Chinese', 'Continental', 'Multi-Cuisine'],
              priceRange: '₹₹₹₹',
              award: [
                'Brand Icon Award — Best Caterer Delhi NCR',
                'Times Food Award — Embassy Restaurant',
                'Times Food Award — Kampai',
              ],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}