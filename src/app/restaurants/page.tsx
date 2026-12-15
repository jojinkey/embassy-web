// EMBASSY CATERING — src/app/restaurants/page.tsx — The group's dining rooms
import type { Metadata } from 'next';
import NavBar from '@/components/primitives/NavBar';
import Moment07Departure from '@/components/Homepage/Moment07departure';
import WhatsappButton from '@/components/ui/WhatsappButton';
import ScriptEyebrow from '@/components/primitives/ScriptEyebrow';
import ButtonPrimary from '@/components/primitives/ButtonPrimary';
import Link from 'next/link';
import { EMBASSY_OUTLETS, GROUP_ROOMS, GROUP_NAME } from '@/lib/restaurants';

export const metadata: Metadata = {
  title: 'Our Restaurants | The Embassy Since 1948 — Connaught Place, Vasant Kunj, Elan Epic',
  description:
    'The dining rooms of The Embassy since 1948 — Connaught Place, Promenade Mall Vasant Kunj and Elan Epic Gurugram — alongside Kampai in Aerocity and Basque in Dehradun. Part of Tasteshop Private Limited.',
  alternates: {
    canonical: 'https://embassy-catering.netlify.app/restaurants',
  },
  openGraph: {
    title: 'Our Restaurants | The Embassy Since 1948',
    description:
      'Three rooms of The Embassy, and two more tables kept by the same house. Connaught Place, Vasant Kunj, Elan Epic, Kampai, Basque.',
  },
};

const restaurantsSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://embassy-catering.netlify.app/restaurants#page',
      name: 'Our Restaurants | The Embassy Since 1948',
      description:
        "The dining rooms of The Embassy — Connaught Place, Promenade Mall Vasant Kunj and Elan Epic Gurugram — alongside Kampai and Basque, part of Tasteshop Private Limited.",
      url: 'https://embassy-catering.netlify.app/restaurants',
      isPartOf: { '@id': 'https://embassy-catering.netlify.app/#website' },
      about: { '@id': 'https://embassy-catering.netlify.app/restaurants/embassy#restaurant' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://embassy-catering.netlify.app' },
        { '@type': 'ListItem', position: 2, name: 'Our Restaurants', item: 'https://embassy-catering.netlify.app/restaurants' },
      ],
    },
  ],
};

export default function RestaurantsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantsSchema) }}
      />
      <NavBar />
      <WhatsappButton />

      <main id="main-content" role="main" style={{ paddingTop: '82px' }}>

        {/* ── OPENING ── */}
        <section className="rest-opening responsive-section" style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl) var(--space-4xl)' }}>
          <div className="rest-opening-grid">
            <div>
              <ScriptEyebrow text="The Group" color="var(--color-primary)" />
              <h1
                className="type-h1"
                style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 300,
                  margin: 'var(--space-md) 0 var(--space-xl)',
                  textWrap: 'balance',
                } as React.CSSProperties}
              >
                Our Restaurants
              </h1>
              <p className="type-body-large" style={{ color: 'rgba(26, 26, 26, 0.78)', maxWidth: '52ch', marginBottom: 'var(--space-lg)' }}>
                The Embassy opened its doors in 1948 at 11-D Connaught Place. Three rooms now
                carry that name, and the same house keeps two more tables — Kampai in Aerocity
                and Basque in Dehradun.
              </p>
              <p className="type-body" style={{ color: 'rgba(26, 26, 26, 0.65)', maxWidth: '52ch', marginBottom: 'var(--space-2xl)' }}>
                One kitchen standard, five addresses, and the same service whether the table is
                for two in South Delhi or a full room in Gurugram. A proud part of {GROUP_NAME}.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
                <ButtonPrimary href="/restaurants/embassy">Explore The Embassy</ButtonPrimary>
              </div>
            </div>

            <figure className="rest-opening-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/restaurants/embassy-connaught-place.jpg"
                alt="The Embassy at 11-D Connaught Place, the house's original room"
                width={318}
                height={252}
              />
              <figcaption className="type-caption" style={{ color: 'rgba(26, 26, 26, 0.65)' }}>
                The Embassy, 11-D Connaught Place — the original room, since 1948
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── FLAGSHIP ── */}
        <section className="responsive-section" style={{ background: 'var(--color-offwhite)', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div className="rest-flagship">
              <div className="rest-flagship-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/restaurants/embassy-logo.png"
                  alt="The Embassy"
                  width={200}
                  height={75}
                  className="rest-flagship-logo"
                />
                <p className="type-eyebrow" style={{ color: 'rgba(255, 255, 255, 0.72)', marginTop: 'var(--space-lg)' }}>
                  Flagship · Since 1948
                </p>
                <p className="type-script" style={{ color: 'var(--color-white)', fontSize: 'clamp(28px, 3vw, 44px)', marginTop: 'var(--space-sm)' }}>
                  11-D Connaught Place
                </p>
              </div>

              <div className="rest-flagship-body">
                <p className="type-eyebrow" style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-md)' }}>
                  The house
                </p>
                <h2 className="type-h2" style={{ color: 'var(--color-text-dark)', fontWeight: 400, marginBottom: 'var(--space-lg)', textWrap: 'balance' } as React.CSSProperties}>
                  The Embassy
                </h2>
                <p className="type-body" style={{ color: 'rgba(26, 26, 26, 0.78)', marginBottom: 'var(--space-lg)' }}>
                  One of the oldest restaurants in India, opened a year after Independence. North
                  Indian and Mughlai cooking, a bar, and three rooms across Delhi and Gurugram —
                  still run to the standard the house set in 1948.
                </p>
                <ul className="rest-flagship-list">
                  {EMBASSY_OUTLETS.map((o) => (
                    <li key={o.id}>
                      <span className="type-eyebrow" style={{ color: 'var(--color-text-dark)' }}>{o.name}</span>
                      <span className="type-caption" style={{ color: 'rgba(26, 26, 26, 0.65)' }}>{o.address[0]}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: 'var(--space-2xl)' }}>
                  <ButtonPrimary href="/restaurants/embassy">Enter The Embassy</ButtonPrimary>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── THE OTHER ROOMS ── */}
        <section className="responsive-section" style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4xl)' }}>
              <p className="type-eyebrow" style={{ color: 'rgba(26, 26, 26, 0.65)', marginBottom: 'var(--space-md)' }}>
                More rooms of the group
              </p>
              <h2 className="type-h2" style={{ color: 'var(--color-text-dark)', fontWeight: 400, textWrap: 'balance' } as React.CSSProperties}>
                Four more addresses, one standard.
              </h2>
            </div>

            <div className="rest-grid">
              {EMBASSY_OUTLETS.filter((o) => o.id !== 'connaught-place').map((o) => (
                <article key={o.id} className="rest-card">
                  <div className="rest-card-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={o.photo} alt={o.photoAlt} loading="lazy" />
                  </div>
                  <p className="type-eyebrow" style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-sm)' }}>
                    The Embassy · {o.eyebrow}
                  </p>
                  <h3 className="type-h3" style={{ color: 'var(--color-text-dark)', fontWeight: 400, marginBottom: 'var(--space-sm)' }}>
                    {o.name}
                  </h3>
                  <p className="type-body" style={{ color: 'rgba(26, 26, 26, 0.65)', fontSize: '15px' }}>
                    {o.address.join(', ')}
                  </p>
                  <Link href="/restaurants/embassy" className="rest-card-link type-eyebrow">
                    View the room
                  </Link>
                </article>
              ))}

              {GROUP_ROOMS.map((r) => (
                /* Outbound door: the whole card is the link to the brand's own site. */
                <a
                  key={r.name}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rest-card rest-card--out rest-card--${r.variant}`}
                  style={
                    {
                      '--ground': r.ground,
                      '--ink': r.ink,
                      '--ink-soft': r.inkSoft,
                      '--rule': r.rule,
                    } as React.CSSProperties
                  }
                >
                  <div className="rest-card-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.image} alt={r.imageAlt} loading="lazy" />
                  </div>
                  <span className="rest-lockup">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.logo} alt="" loading="lazy" />
                  </span>
                  <p className="type-eyebrow rest-card-eyebrow">{r.location}</p>
                  <h3 className="type-h3 rest-card-name">{r.name}</h3>
                  <p className="type-body rest-card-desc">{r.desc}</p>
                  <span className="rest-card-cta type-eyebrow">
                    {r.cta}
                    <span className="rest-card-cta-mark" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── CROSS-LINK TO CATERING ── */}
        <section className="responsive-section rest-cta" style={{ padding: 'var(--space-5xl) var(--space-xl)', textAlign: 'center' }}>
          <div style={{ maxWidth: '680px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
            <ScriptEyebrow text="From Our Kitchens" color="rgba(201, 168, 76, 0.95)" />
            <h2 className="type-h2" style={{ color: 'var(--color-white)', fontWeight: 400, margin: 'var(--space-md) 0 var(--space-lg)', textWrap: 'balance' } as React.CSSProperties}>
              A table seats four. A celebration seats four thousand.
            </h2>
            <p className="type-body" style={{ color: 'rgba(255, 255, 255, 0.82)', marginBottom: 'var(--space-2xl)' }}>
              The same kitchen that runs these rooms has catered Delhi&apos;s weddings, diplomatic
              receptions and corporate galas since 1948.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact" className="luxury-btn-white type-button">Plan an Event</Link>
              <Link href="/weddings" className="rest-ghost-btn type-button">Wedding Catering</Link>
            </div>
          </div>
        </section>

      </main>

      <Moment07Departure />

      <style dangerouslySetInnerHTML={{ __html: `
        .rest-opening-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: var(--space-4xl);
          align-items: center;
        }
        .rest-opening-photo {
          margin: 0;
          border: var(--border-luxury-gold);
          padding: var(--space-md);
          background: #FFFFFF;
        }
        .rest-opening-photo img {
          display: block;
          width: 100%;
          height: auto;
          filter: grayscale(1) contrast(1.05);
        }
        .rest-opening-photo figcaption {
          display: block;
          margin-top: var(--space-md);
          padding-top: var(--space-sm);
          border-top: 1px solid rgba(201, 168, 76, 0.25);
        }

        .rest-flagship {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          background: #FFFFFF;
          border: var(--border-luxury-gold);
          box-shadow: none;
          transition: box-shadow var(--dur-hover) var(--ease-embassy);
        }
        .rest-flagship:hover {
          box-shadow: 0 16px 40px rgba(26, 26, 26, 0.08);
        }
        .rest-flagship-photo {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: var(--space-3xl);
          background: var(--gradient-primary);
          min-height: 380px;
        }
        .rest-flagship-photo::after {
          content: '';
          position: absolute;
          inset: 14px;
          border: 1px solid rgba(201, 168, 76, 0.35);
          pointer-events: none;
        }
        .rest-flagship-logo { width: 170px; height: auto; display: block; }
        .rest-flagship-body { padding: var(--space-4xl) var(--space-3xl); }
        .rest-flagship-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
          border-top: 1px solid rgba(26, 26, 26, 0.1);
          padding-top: var(--space-lg);
        }
        .rest-flagship-list li {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .rest-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-3xl) var(--space-2xl);
        }
        .rest-card {
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(26, 26, 26, 0.1);
          padding: var(--space-lg);
          background: #FFFFFF;
          transition: box-shadow var(--dur-hover) var(--ease-embassy), border-color var(--dur-hover) var(--ease-embassy);
        }
        .rest-card:hover {
          box-shadow: 0 16px 40px rgba(26, 26, 26, 0.1);
          border-color: rgba(201, 168, 76, 0.55);
        }
        .rest-card-photo {
          overflow: hidden;
          margin-bottom: var(--space-lg);
          border: 1px solid rgba(201, 168, 76, 0.2);
        }
        .rest-card-photo img {
          display: block;
          width: 100%;
          height: auto;
          transition: transform 0.9s var(--ease-embassy);
        }
        .rest-card:hover .rest-card-photo img { transform: scale(1.03); }
        .rest-card-link {
          margin-top: auto;
          align-self: flex-start;
          padding-top: var(--space-lg);
          color: var(--color-primary);
          text-decoration: none;
          display: inline-block;
          position: relative;
          padding-bottom: 4px;
          border-bottom: 1px solid rgba(177, 18, 38, 0.35);
          transition: border-color var(--dur-hover) var(--ease-embassy), letter-spacing var(--dur-hover) var(--ease-embassy);
        }
        .rest-card-link:hover { border-color: var(--color-primary); letter-spacing: 0.3em; }

        /* ── OUTBOUND BRAND CARDS (Kampai, Basque) ───────────────────────
           These two are sister brands that live elsewhere: the whole card is
           dressed in the brand's own ground and type, so the pair reads as a
           separate row, not as two more Embassy rooms. */
        .rest-card--out {
          text-decoration: none;
          color: inherit;
          cursor: pointer;
          background: var(--ground);
          border-color: var(--ground);
        }
        .rest-card--out:hover {
          border-color: var(--rule);
          box-shadow: 0 18px 44px rgba(20, 33, 61, 0.22);
        }
        .rest-card--out:focus-visible {
          outline: 2px solid var(--ink);
          outline-offset: 3px;
        }
        .rest-card--out .rest-card-photo {
          aspect-ratio: 16 / 9;
          border: 1px solid var(--rule);
        }
        .rest-card--out .rest-card-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .rest-lockup {
          display: flex;
          align-items: center;
          min-height: 110px;
        }
        .rest-lockup img {
          display: block;
          width: 100%;
          max-width: 148px;
          height: auto;
        }
        .rest-card-eyebrow {
          color: var(--ink-soft);
        }
        .rest-card-name {
          color: var(--ink);
          font-weight: 400;
        }
        .rest-card-desc {
          color: var(--ink-soft);
          font-size: 15px;
        }
        .rest-card-cta {
          margin-top: auto;
          border-top: 1px solid var(--rule);
          color: var(--ink);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-md);
          transition: border-color var(--dur-hover) var(--ease-embassy), letter-spacing var(--dur-hover) var(--ease-embassy);
        }
        .rest-card--out:hover .rest-card-cta {
          border-top-color: var(--ink-soft);
          letter-spacing: 0.24em;
        }
        .rest-card-cta-mark {
          font-size: 13px;
          line-height: 1;
        }

        /* Kampai — dense and precise: tight rhythm, one rule, no ornament. */
        .rest-card--kampai {
          padding: var(--space-xl);
        }
        .rest-card--kampai .rest-card-photo {
          margin-bottom: var(--space-2xl);
        }
        .rest-card--kampai .rest-lockup {
          margin-bottom: var(--space-xl);
        }
        .rest-card--kampai .rest-card-eyebrow {
          letter-spacing: 0.32em;
          margin-bottom: var(--space-md);
        }
        .rest-card--kampai .rest-card-name {
          margin-bottom: var(--space-md);
        }
        .rest-card--kampai .rest-card-desc {
          line-height: 1.75;
          margin-bottom: var(--space-xl);
        }
        .rest-card--kampai .rest-card-cta {
          padding-top: var(--space-lg);
        }
        .rest-card--kampai .rest-lockup img {
          max-width: 190px;
        }

        /* Basque — open and soft: wide margins, looser leading, warm light. */
        .rest-card--basque {
          padding: var(--space-2xl);
        }
        .rest-card--basque .rest-card-photo {
          margin-bottom: var(--space-3xl);
        }
        .rest-card--basque .rest-lockup {
          margin-bottom: var(--space-2xl);
        }
        .rest-card--basque .rest-lockup img {
          max-width: 168px;
        }
        .rest-card--basque .rest-card-eyebrow {
          letter-spacing: 0.26em;
          margin-bottom: var(--space-lg);
        }
        .rest-card--basque .rest-card-name {
          margin-bottom: var(--space-lg);
        }
        .rest-card--basque .rest-card-desc {
          line-height: 2;
          margin-bottom: var(--space-2xl);
        }
        .rest-card--basque .rest-card-cta {
          padding-top: var(--space-xl);
        }

        .rest-cta {
          position: relative;
          background: var(--section-red-bg);
          overflow: hidden;
        }
        .rest-ghost-btn {
          background: transparent !important;
          color: var(--color-white) !important;
          border: 1px solid rgba(255, 255, 255, 0.55) !important;
          border-radius: 999px;
          padding: var(--space-md) var(--space-xl);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: all var(--dur-hover) var(--ease-embassy);
        }
        .rest-ghost-btn:hover {
          transform: translateY(-3px);
          border-color: var(--color-white) !important;
          background: rgba(255, 255, 255, 0.1) !important;
        }
        .rest-cta::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 70% 30%, rgba(255, 255, 255, 0.12), transparent 55%);
          pointer-events: none;
        }

        @media (max-width: 900px) {
          .rest-opening-grid { grid-template-columns: 1fr; gap: var(--space-2xl); }
          .rest-flagship { grid-template-columns: 1fr; }
          .rest-flagship-body { padding: var(--space-2xl) var(--space-xl); }
          .rest-grid { grid-template-columns: 1fr; gap: var(--space-2xl); }
        }
      ` }} />
    </>
  );
}
