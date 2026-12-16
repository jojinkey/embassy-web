// EMBASSY CATERING — src/app/restaurants/embassy/page.tsx — The Embassy Restaurant
import type { Metadata } from 'next';
import NavBar from '@/components/primitives/NavBar';
import Moment07Departure from '@/components/Homepage/Moment07departure';
import WhatsappButton from '@/components/ui/WhatsappButton';
import ScriptEyebrow from '@/components/primitives/ScriptEyebrow';
import Link from 'next/link';
import { EMBASSY_OUTLETS, SIGNATURES, CUISINES, RESERVE_NOTE, GROUP_NAME, SHOW_UNCLEARED_PHOTOS, VK_GALLERY } from '@/lib/restaurants';
import { dims } from '@/lib/imageDimensions';

/**
 * The signatures that have photography, and only those whose picture and name
 * agree. The other four are named in the line beneath rather than shown with a
 * picture that is not theirs. Both pictures here come from the same styled set
 * (their own room, red placemat, typewriter) so the row reads as one shoot.
 */
const SIGNATURE_PHOTOS = [
  {
    name: 'Tandoori Chicken',
    src: '/restaurants/signatures/tandoori-chicken.jpg',
    alt: 'Tandoori chicken on a plate at The Embassy, with mint chutney and pickled onion',
  },
  {
    name: 'Seekh Kebab',
    src: '/restaurants/signatures/rampuri-seekh-kebab.jpg',
    alt: 'Rampuri seekh kebab on a plate at The Embassy, with mint chutney and pickled onion',
  },
  // A different shoot from the pair above: no placemat, no props, a plate on a
  // clean surface. It gets its own full-width card rather than sitting beside the
  // styled set. Chana Bhatura is not here: its only photograph is 768 by 512 and
  // cannot carry a card this size on a retina screen, so it is named beneath.
];

/**
 * The one signature photograph that belongs to its own shoot, shown full width.
 * 3:2 is the widest ratio that holds the whole dish without upscaling: the bowl
 * and its stand are 1480px tall in a 2400px square source, so a 16:9 frame would
 * need 2631px of width and the stand already touches the bottom edge.
 */
const WIDE_SIGNATURE = {
  name: 'Butter Chicken',
  src: '/restaurants/signatures/butter-chicken-wide.jpg',
  width: 1600,
  height: 1067,
  alt: 'Butter chicken in a white bowl on a stand at The Embassy',
};

const PHOTOGRAPHED = new Set([...SIGNATURE_PHOTOS.map((dish) => dish.name), WIDE_SIGNATURE.name]);

export const metadata: Metadata = {
  title: 'The Embassy Restaurant Since 1948 | Connaught Place, Vasant Kunj, Elan Epic',
  description:
    'The Embassy Restaurant, one of India\u2019s oldest restaurants, opened at 11-D Connaught Place in 1948. Three rooms today: Connaught Place, Promenade Mall Vasant Kunj and Elan Epic Gurugram. Reserve a table.',
  alternates: {
    canonical: 'https://embassy-catering.netlify.app/restaurants/embassy',
  },
  openGraph: {
    title: 'The Embassy Restaurant | Since 1948',
    description:
      'North Indian and Mughlai cooking, a bar, and three rooms across Delhi and Gurugram — the restaurant the house was built on.',
  },
};

// Restaurant schema for this page only. It deliberately carries none of the
// catering node's rating, address or email: the restaurant is its own business.
const restaurantSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Restaurant',
      '@id': 'https://embassy-catering.netlify.app/restaurants/embassy#restaurant',
      name: 'The Embassy Restaurant',
      alternateName: ['The Embassy', 'The Embassy Since 1948'],
      foundingDate: '1948',
      description:
        "One of India's oldest restaurants, opened at 11-D Connaught Place in 1948. North Indian and Mughlai cooking, a bar, and three rooms across Delhi and Gurugram.",
      servesCuisine: ['North Indian', 'Mughlai', 'Continental', 'Street Food'],
      priceRange: '₹₹₹',
      url: 'https://embassy-catering.netlify.app/restaurants/embassy',
      telephone: '+91-11-2341-6434',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '11-D, Connaught Place',
        addressLocality: 'New Delhi',
        addressRegion: 'Delhi',
        postalCode: '110001',
        addressCountry: 'IN',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '12:30',
          closes: '23:00',
        },
      ],
      department: [
        {
          '@type': 'Restaurant',
          name: 'The Embassy — Promenade Mall, Vasant Kunj',
          telephone: '+91-93192-74012',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '2nd Floor, Promenade Mall, L-14, Masoodpur',
            addressLocality: 'Vasant Kunj, New Delhi',
            addressRegion: 'Delhi',
            postalCode: '110070',
            addressCountry: 'IN',
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '12:00',
              closes: '23:00',
            },
          ],
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.0',
            reviewCount: '90',
            bestRating: '5',
            worstRating: '1',
          },
        },
        {
          '@type': 'Restaurant',
          name: 'The Embassy — Elan Epic, Gurugram',
          telephone: '+91-84484-96872',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Ground Floor, 25/26/27, Elan Epic Mall, Sector 69',
            addressLocality: 'Gurugram',
            addressRegion: 'Haryana',
            addressCountry: 'IN',
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '12:00',
              closes: '23:00',
            },
          ],
        },
      ],
      parentOrganization: { '@id': 'https://embassy-catering.netlify.app/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://embassy-catering.netlify.app' },
        { '@type': 'ListItem', position: 2, name: 'Our Restaurants', item: 'https://embassy-catering.netlify.app/restaurants' },
        { '@type': 'ListItem', position: 3, name: 'The Embassy', item: 'https://embassy-catering.netlify.app/restaurants/embassy' },
      ],
    },
  ],
};

const directionsUrl = (address: string[]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `The Embassy Restaurant, ${address.join(', ')}`
  )}`;

/**
 * A room's interior photographs. Preview only: rendered behind
 * SHOW_UNCLEARED_PHOTOS, because none of these files has a confirmed licence yet.
 */
function RoomGallery({
  eyebrow,
  heading,
  lead,
  shots,
}: {
  eyebrow: string;
  heading: string;
  lead?: { src: string; alt: string; width: number; height: number };
  shots: { src: string; alt: string }[];
}) {
  return (
    <div className="rest-gallery">
      <div className="rest-gallery-head">
        <ScriptEyebrow text={eyebrow} color="var(--color-primary)" />
        <h2
          className="type-h2"
          style={{ color: 'var(--color-text-dark)', fontWeight: 400, textWrap: 'balance' } as React.CSSProperties}
        >
          {heading}
        </h2>
      </div>

      {lead && (
        <figure className="rest-gallery-lead">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lead.src} alt={lead.alt} width={lead.width} height={lead.height} loading="lazy" />
        </figure>
      )}

      <div className="rest-gallery-grid">
        {shots.map((shot) => (
          <figure key={shot.src} className="rest-gallery-shot">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot.src} alt={shot.alt} width={1200} height={800} loading="lazy" />
          </figure>
        ))}
      </div>
    </div>
  );
}

export default function EmbassyRestaurantPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />
      <NavBar />
      <WhatsappButton />

      <main id="main-content" role="main" style={{ paddingTop: '82px' }}>

        {/* ── HERO ── */}
        <section className="rest-hero" aria-label="The Embassy Restaurant">
          <div className="rest-hero-scrim" aria-hidden="true" />
          <div className="rest-hero-inner">
            <ScriptEyebrow text="Since 1948" color="rgba(201, 168, 76, 0.95)" />
            <p className="type-eyebrow rest-hero-eyebrow">The Restaurant</p>
            <h1 className="rest-hero-title">The Embassy</h1>
            <p className="rest-hero-lede">
              Delhi&apos;s table since 1948. North Indian and Mughlai cooking, a bar that has
              outlasted every trend, and three rooms across Delhi and Gurugram.
            </p>
            <div className="rest-hero-actions">
              <a href="#rooms" className="glass-btn" data-tone="clear">Reserve a Table</a>
              <a href="tel:+911123416434" className="glass-btn" data-tone="clear">
                Call Connaught Place
              </a>
            </div>
          </div>

          {/* Brand lockup, bottom-right inside the hero */}
          <div className="rest-hero-lockup">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/restaurants/embassy-logo.png" alt="The Embassy" width={200} height={75} />
            <span className="type-caption">11-D Connaught Place · Est. 1948</span>
          </div>
        </section>

        {/* ── THE STORY ── */}
        <section className="responsive-section" style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div className="rest-story-grid">
            <div className="rest-story-mark" aria-hidden="true">
              <span>1948</span>
            </div>
            <div>
              <ScriptEyebrow text="Our Story" color="var(--color-primary)" />
              <h2 className="type-h2" style={{ color: 'var(--color-text-dark)', fontWeight: 300, margin: 'var(--space-md) 0 var(--space-xl)', textWrap: 'balance' } as React.CSSProperties}>
                A year after Independence, a room opened in Connaught Place.
              </h2>
              <div className="rest-story-body">
                <p>
                  The Embassy opened in 1948 at 11-D Connaught Place, and has been serving from
                  that address ever since — which makes it one of the oldest restaurants in India.
                  The room is colonial in its bones: high ceilings, arches, a bar along one wall.
                </p>
                <p>
                  The cooking has not chased fashion. North Indian and Mughlai, kebabs from the
                  tandoor, a continental page kept for the regulars who have ordered from it for
                  forty years. Butter Chicken and Dal Meat have been on the card longer than most
                  of the city&apos;s restaurants have existed.
                </p>
                <p>
                  In 2026 the house opened a second room in South Delhi, at Promenade Mall in
                  Vasant Kunj — forty-five covers inside, a terrace for thirty-five more. A third
                  stands on the ground floor of Elan Epic in Gurugram. Same card, same service.
                </p>
                <p>
                  The restaurant and the catering house are one family, and always have been. The
                  kitchen that sends out a table for four at Connaught Place is the kitchen behind
                  Embassy Catering&apos;s weddings and diplomatic banquets.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── THE THREE ROOMS ── */}
        <section id="rooms" className="responsive-section" style={{ background: 'var(--color-offwhite)', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div className="rest-rooms-head">
              <ScriptEyebrow text="The Rooms" color="var(--color-primary)" />
              <h2 className="type-h2" style={{ color: 'var(--color-text-dark)', fontWeight: 400, textWrap: 'balance' } as React.CSSProperties}>
                Three addresses. One kitchen standard.
              </h2>
            </div>

            <div className="rest-rooms-grid">
              {EMBASSY_OUTLETS.map((o) => (
                <article key={o.id} className="rest-room">
                  {o.photo ? (
                    <div className="rest-room-photo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={o.photo} alt={o.photoAlt} {...dims(o.photo)} loading="lazy" />
                    </div>
                  ) : (
                    <div className="rest-room-seal" aria-hidden="true">
                      <span className="type-script">1948</span>
                      <span className="type-eyebrow">The original room</span>
                    </div>
                  )}

                  <p className="type-eyebrow" style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-sm)' }}>
                    {o.eyebrow}
                  </p>
                  <h3 className="type-h3" style={{ color: 'var(--color-text-dark)', fontWeight: 400, marginBottom: 'var(--space-md)' }}>
                    {o.name}
                  </h3>
                  <p className="rest-room-line">{o.blurb}</p>

                  <address className="rest-room-address">
                    {o.address.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                    <span className="rest-room-hours">{o.hours}</span>
                  </address>

                  <div className="rest-room-actions">
                    <a href={o.phoneHref} className="rest-room-phone">{o.phoneDisplay}</a>
                    <a
                      href={directionsUrl(o.address)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rest-room-dir type-eyebrow"
                    >
                      Directions ↗
                    </a>
                  </div>

                  {o.reserveUrl ? (
                    <a href={o.reserveUrl} className="glass-btn rest-room-cta" data-tone="light">
                      Reserve a Table
                    </a>
                  ) : (
                    <a href={o.phoneHref} className="glass-btn rest-room-cta" data-tone="light">
                      Book by Phone
                    </a>
                  )}
                </article>
              ))}
            </div>

            {SHOW_UNCLEARED_PHOTOS && (
              <>
                <RoomGallery
                  eyebrow="Inside Vasant Kunj"
                  heading="Forty-five covers inside, thirty-five more on the terrace."
                  lead={VK_GALLERY.lead}
                  shots={VK_GALLERY.shots}
                />
              </>
            )}

            <p className="type-caption" style={{ color: 'rgba(26, 26, 26, 0.65)', textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
              {RESERVE_NOTE} Connaught Place takes bookings on the phone; Vasant Kunj and Elan Epic
              also take them online.
            </p>
          </div>
        </section>

        {/* ── THE CARD ── */}
        <section className="responsive-section" style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="rest-card-head">
              <ScriptEyebrow text="From the Kitchen" color="var(--color-primary)" />
              <h2 className="type-h2" style={{ color: 'var(--color-text-dark)', fontWeight: 400, textWrap: 'balance' } as React.CSSProperties}>
                What the house is known for.
              </h2>
            </div>

            <div className="rest-kitchen">
              <p className="type-eyebrow rest-kitchen-label">Signatures</p>
              <div className="rest-signature-row">
                {SIGNATURE_PHOTOS.map((dish) => (
                  <figure key={dish.name} className="rest-signature-card">
                    <img
                      src={dish.src}
                      alt={dish.alt}
                      width={1000}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption className="rest-signature-name">{dish.name}</figcaption>
                  </figure>
                ))}
              </div>
              <figure className="rest-signature-wide">
                <img
                  src={WIDE_SIGNATURE.src}
                  alt={WIDE_SIGNATURE.alt}
                  width={WIDE_SIGNATURE.width}
                  height={WIDE_SIGNATURE.height}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="rest-signature-name">{WIDE_SIGNATURE.name}</figcaption>
              </figure>
              <p className="rest-signature-line">
                Also on the card: {SIGNATURES.filter((dish) => !PHOTOGRAPHED.has(dish)).join(', ')}.
              </p>

              <div className="rest-kitchen-foot">
                <p className="type-eyebrow rest-kitchen-label">The card covers</p>
                <ul className="rest-cuisines">
                  {CUISINES.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <p className="type-body" style={{ color: 'rgba(26, 26, 26, 0.65)', fontSize: '15px', marginTop: 'var(--space-xl)', maxWidth: '64ch' }}>
                  A full bar runs alongside the kitchen. The card is the same at all three rooms,
                  with the day&apos;s specials set by each kitchen.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── THE HOUSE BEHIND IT ── */}
        <section className="responsive-section rest-closing" style={{ padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <ScriptEyebrow text="The Same House" color="rgba(201, 168, 76, 0.95)" />
            <h2 className="type-h2" style={{ color: 'var(--color-white)', fontWeight: 400, margin: 'var(--space-md) 0 var(--space-lg)', textWrap: 'balance' } as React.CSSProperties}>
              From this kitchen to your celebration.
            </h2>
            <p className="type-body" style={{ color: 'rgba(255, 255, 255, 0.82)', marginBottom: 'var(--space-2xl)' }}>
              Embassy Catering has fed Delhi&apos;s weddings, corporate tables and diplomatic
              receptions since the restaurant opened. A part of {GROUP_NAME}.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/weddings" className="glass-btn" data-tone="bar" data-emphasis="primary">Wedding Catering</Link>
              <Link href="/events" className="glass-btn" data-tone="bar" data-emphasis="secondary">Event Catering</Link>
              <Link href="/restaurants" className="glass-btn" data-tone="bar" data-emphasis="secondary">All Our Restaurants</Link>
            </div>
          </div>
        </section>

      </main>

      <Moment07Departure />

      <style dangerouslySetInnerHTML={{ __html: `
        /* ── HERO ── */
        .rest-hero {
          position: relative;
          min-height: 88svh;
          display: flex;
          align-items: flex-end;
          overflow: hidden;
          padding: var(--space-5xl) var(--space-3xl) var(--space-4xl);
          background-image: url('/restaurants/embassy-connaught-place.jpg');
          background-size: cover;
          background-position: center 35%;
          background-color: #1A0A0B;
        }
        .rest-hero-scrim {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse at 75% 15%, rgba(177, 18, 38, 0.38), transparent 55%),
            linear-gradient(105deg, rgba(18, 5, 6, 0.92) 0%, rgba(18, 5, 6, 0.78) 45%, rgba(18, 5, 6, 0.55) 100%);
          pointer-events: none;
        }
        .rest-hero-inner {
          position: relative;
          z-index: 2;
          max-width: 760px;
        }
        .rest-hero-eyebrow {
          color: rgba(255, 255, 255, 0.72);
          margin: var(--space-lg) 0 var(--space-md);
        }
        .rest-hero-title {
          font-family: var(--font-display);
          font-size: clamp(56px, 9vw, 132px);
          font-weight: 300;
          line-height: 0.98;
          letter-spacing: -0.02em;
          color: var(--color-white);
          margin-bottom: var(--space-lg);
          text-wrap: balance;
        }
        .rest-hero-lede {
          font-family: var(--font-body);
          font-size: 16px;
          line-height: 1.8;
          color: rgba(255, 255, 255, 0.85);
          max-width: 46ch;
          margin-bottom: var(--space-2xl);
        }
        .rest-hero-actions {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
        }
        .rest-hero-lockup {
          position: absolute;
          right: var(--space-3xl);
          bottom: calc(var(--space-3xl) + 64px);
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: var(--space-sm);
          text-align: right;
        }
        .rest-hero-lockup img { width: 190px; height: auto; display: block; }
        .rest-hero-lockup span {
          color: rgba(255, 255, 255, 0.72);
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        /* ── STORY ── */
        .rest-story-grid {
          max-width: 1150px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 0.42fr 0.58fr;
          gap: var(--space-4xl);
          align-items: start;
        }
        .rest-story-mark {
          border: var(--border-double-gold);
          padding: var(--space-3xl) var(--space-lg);
          text-align: center;
          position: sticky;
          top: 140px;
        }
        .rest-story-mark span {
          display: block;
          font-family: var(--font-display);
          font-size: clamp(64px, 8vw, 118px);
          font-weight: 300;
          line-height: 1;
          color: var(--color-primary);
          letter-spacing: -0.02em;
        }
        .rest-story-body p {
          font-family: var(--font-body);
          font-size: 16px;
          line-height: 1.85;
          color: rgba(26, 26, 26, 0.85);
          margin-bottom: var(--space-lg);
          max-width: 68ch;
        }
        .rest-story-body p:last-child { margin-bottom: 0; }

        /* ── ROOMS ── */
        .rest-rooms-head { text-align: center; margin-bottom: var(--space-4xl); }
        .rest-rooms-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-2xl);
        }
        .rest-room {
          display: flex;
          flex-direction: column;
          background: #FFFFFF;
          border: 1px solid rgba(26, 26, 26, 0.1);
          padding: var(--space-lg);
          transition: box-shadow var(--dur-hover) var(--ease-embassy), border-color var(--dur-hover) var(--ease-embassy);
        }
        .rest-room:hover {
          box-shadow: 0 16px 40px rgba(26, 26, 26, 0.1);
          border-color: rgba(201, 168, 76, 0.55);
        }
        .rest-room-photo {
          overflow: hidden;
          border: 1px solid rgba(201, 168, 76, 0.2);
          margin-bottom: var(--space-lg);
        }
        .rest-room-photo img {
          display: block;
          width: 100%;
          height: auto;
          transition: transform 0.9s var(--ease-embassy);
        }
        .rest-room:hover .rest-room-photo img { transform: scale(1.03); }
        .rest-room-seal {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--space-sm);
          aspect-ratio: 4 / 3;
          margin-bottom: var(--space-lg);
          border: var(--border-double-gold);
          background: var(--color-ivory);
          text-align: center;
        }
        .rest-room-seal .type-script {
          font-size: clamp(44px, 4.5vw, 64px);
          color: var(--color-primary);
          line-height: 1;
        }
        .rest-room-seal .type-eyebrow { color: rgba(26, 26, 26, 0.65); }
        .rest-room-line {
          font-family: var(--font-body);
          font-size: 15px;
          line-height: 1.75;
          color: rgba(26, 26, 26, 0.78);
          margin-bottom: var(--space-lg);
        }
        .rest-room-address {
          font-style: normal;
          display: flex;
          flex-direction: column;
          gap: 2px;
          font-family: var(--font-body);
          font-size: 14px;
          line-height: 1.7;
          color: rgba(26, 26, 26, 0.85);
          padding-top: var(--space-md);
          border-top: 1px solid rgba(26, 26, 26, 0.1);
        }
        .rest-room-hours {
          margin-top: var(--space-sm);
          color: rgba(26, 26, 26, 0.65);
          font-size: 13px;
          letter-spacing: 0.04em;
        }
        .rest-room-actions {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: var(--space-md);
          margin: var(--space-md) 0 var(--space-lg);
          flex-wrap: wrap;
        }
        .rest-room-phone {
          font-family: var(--font-body);
          font-size: 14px;
          letter-spacing: 0.04em;
          color: var(--color-primary);
          text-decoration: none;
          border-bottom: 1px solid rgba(177, 18, 38, 0.3);
          transition: border-color var(--dur-hover) var(--ease-embassy);
        }
        .rest-room-phone:hover { border-color: var(--color-primary); }
        .rest-room-dir {
          color: rgba(26, 26, 26, 0.65);
          text-decoration: none;
          transition: color var(--dur-hover) var(--ease-embassy);
        }
        .rest-room-dir:hover { color: var(--color-primary); }
        .rest-room-cta { margin-top: auto; align-self: flex-start; }

        /* ── THE CARD ── */
        .rest-card-head { text-align: center; margin-bottom: var(--space-4xl); }
        .rest-kitchen {
          border-top: 1px solid rgba(201, 168, 76, 0.3);
          padding-top: var(--space-3xl);
        }
        .rest-kitchen-label {
          color: rgba(26, 26, 26, 0.65);
          margin-bottom: var(--space-lg);
        }
        .rest-signature-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--space-xl);
        }
        .rest-signature-card { margin: 0; }
        .rest-signature-card img {
          display: block;
          width: 100%;
          height: auto;
          aspect-ratio: 1 / 1;
          object-fit: cover;
        }
        .rest-signature-name {
          font-family: var(--font-display);
          font-size: clamp(20px, 1.7vw, 26px);
          font-weight: 400;
          color: var(--color-text-dark);
          padding: var(--space-md) 0 var(--space-sm);
          border-bottom: 1px solid rgba(26, 26, 26, 0.12);
        }
        .rest-signature-wide {
          margin: var(--space-xl) 0 0;
        }
        .rest-signature-wide img {
          display: block;
          width: 100%;
          height: auto;
          aspect-ratio: 3 / 2;
          object-fit: cover;
        }
        .rest-signature-line {
          font-family: var(--font-body);
          font-size: 14px;
          line-height: 1.9;
          letter-spacing: 0.04em;
          color: rgba(26, 26, 26, 0.7);
          margin-top: var(--space-lg);
          max-width: 60ch;
        }
        .rest-signatures {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0 var(--space-2xl);
        }
        .rest-signatures li {
          font-family: var(--font-display);
          font-size: clamp(22px, 2vw, 30px);
          font-weight: 400;
          color: var(--color-text-dark);
          padding: var(--space-md) 0;
          border-bottom: 1px solid rgba(26, 26, 26, 0.08);
        }
        .rest-kitchen-foot { margin-top: var(--space-3xl); }
        .rest-cuisines {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm) var(--space-md);
        }
        .rest-cuisines li {
          font-family: var(--font-body);
          font-size: 13px;
          letter-spacing: 0.06em;
          color: rgba(26, 26, 26, 0.85);
          border: 1px solid rgba(26, 26, 26, 0.14);
          padding: 8px 14px;
        }

        /* ── VASANT KUNJ GALLERY (preview only, behind NEXT_PUBLIC_SHOW_UNCLEARED_PHOTOS) ── */
        .rest-gallery { margin-top: var(--space-5xl); }
        .rest-gallery-head { text-align: center; margin-bottom: var(--space-2xl); }
        .rest-gallery-lead {
          margin: 0 0 var(--space-md);
          overflow: hidden;
          border: 1px solid rgba(201, 168, 76, 0.2);
        }
        .rest-gallery-lead img {
          display: block;
          width: 100%;
          height: auto;
          aspect-ratio: 1800 / 760;
          object-fit: cover;
        }
        .rest-gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-md);
        }
        .rest-gallery-shot {
          margin: 0;
          overflow: hidden;
          border: 1px solid rgba(201, 168, 76, 0.2);
        }
        .rest-gallery-shot img {
          display: block;
          width: 100%;
          height: auto;
          aspect-ratio: 3 / 2;
          object-fit: cover;
        }

        /* ── CLOSING ── */
        .rest-closing {
          position: relative;
          background: var(--section-red-bg);
          overflow: hidden;
        }
        .rest-closing::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.12), transparent 55%);
          pointer-events: none;
        }

        @media (max-width: 1024px) {
          .rest-rooms-grid { grid-template-columns: 1fr; gap: var(--space-2xl); }
          .rest-gallery-grid { grid-template-columns: repeat(2, 1fr); }
          .rest-room { max-width: 560px; margin: 0 auto; width: 100%; }
        }
        @media (max-width: 900px) {
          .rest-hero { min-height: 78svh; padding: var(--space-4xl) var(--space-xl) var(--space-5xl); background-position: center 30%; }
          .rest-hero-lockup { right: var(--space-xl); bottom: var(--space-xl); }
          .rest-hero-lockup img { width: 140px; }
          .rest-story-grid { grid-template-columns: 1fr; gap: var(--space-2xl); }
          .rest-story-mark { position: static; padding: var(--space-2xl) var(--space-lg); }
          .rest-signatures { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .rest-gallery-lead img { aspect-ratio: 4 / 3; }
          .rest-gallery { margin-top: var(--space-4xl); }
          .rest-hero-title { font-size: clamp(48px, 14vw, 72px); }
          .rest-signatures { grid-template-columns: 1fr; }
          .rest-signature-row { grid-template-columns: 1fr; max-width: 420px; }
          .rest-hero {
            flex-direction: column;
            justify-content: flex-end;
            align-items: flex-start;
            padding-bottom: var(--space-5xl);
          }
          .rest-hero-lockup {
            position: static;
            order: -1;
            align-items: flex-start;
            text-align: left;
            margin: 0 0 var(--space-xl);
          }
          .rest-hero-lockup span { display: none; }
          .rest-hero-actions { flex-direction: column; align-items: stretch; width: 100%; }
          .rest-hero-actions a { text-align: center; justify-content: center; }
        }
      ` }} />
    </>
  );
}
