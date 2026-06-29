// EMBASSY CATERING — src/app/events/page.tsx — SEO Optimized June 24, 2026
import type { Metadata } from 'next';
import NavBar from '@/components/primitives/NavBar';
import Moment07Departure from '@/components/Homepage/Moment07departure';
import EnquiryForm from '@/components/lead/EnquiryForm';
import TestimonialGrid from '@/components/shared/Testimonials';
import FAQAccordion, { CORE_FAQS } from '@/components/shared/FAQAccordion';
import GoogleReviews from '@/components/shared/GoogleReviews';
import WhatsappButton from '@/components/ui/WhatsappButton';
import ScriptEyebrow from '@/components/primitives/ScriptEyebrow';

export const metadata: Metadata = {
  title: 'Corporate & Diplomatic Event Catering Delhi | Embassy Since 1948',
  description:
    'Corporate event catering Delhi NCR — diplomatic receptions, conferences, product launches, and galas for 50–5,000 guests. Trusted by Fortune 500 and government since 1948. Quote in 24 hours.',
  openGraph: {
    title: 'Corporate & Event Catering Delhi NCR | The Embassy Catering Since 1948',
    description: 'Trusted by embassies, government, and Fortune 500 for corporate and diplomatic catering in Delhi NCR since 1948.',
  },
  alternates: {
    canonical: 'https://embassy-catering.netlify.app/events',
  },
};

// Events page structured data for SEO & AEO
const eventSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://embassy-catering.netlify.app/events#service',
      name: 'Corporate & Event Catering Delhi NCR',
      serviceType: 'Corporate Event Catering',
      description: 'Premium corporate lunches, dinners, conferences, diplomatic receptions, and galas for 50–5,000 guests in Delhi NCR. Trusted by Fortune 500, government institutions, and foreign embassies since 1948.',
      provider: { '@id': 'https://embassy-catering.netlify.app/#organization' },
      areaServed: { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://embassy-catering.netlify.app' },
        { '@type': 'ListItem', position: 2, name: 'Corporate & Event Catering', item: 'https://embassy-catering.netlify.app/events' },
      ],
    },
  ],
};

const EVENT_TYPES = [
  { icon: '🏢', title: 'Corporate Lunches & Dinners', desc: '100 – 2,000 guests' },
  { icon: '🎙️', title: 'Conferences & Product Launches', desc: '50 – 3,000 guests' },
  { icon: '🏛️', title: 'Diplomatic Receptions', desc: 'Protocol-compliant catering' },
  { icon: '🏆', title: 'Award Ceremonies & Galas', desc: '200 – 5,000 guests' },
  { icon: '🍸', title: 'Cocktail & Networking Events', desc: 'High-presentation canape service' },
  { icon: '🎂', title: 'Social Celebrations', desc: 'Birthdays, anniversaries, milestones' },
];

const CLIENT_TYPES = [
  { icon: '🏛️', title: 'Foreign Embassies' },
  { icon: '🏢', title: 'Corporate Houses' },
  { icon: '🎓', title: 'Educational Institutions' },
  { icon: '🏛️', title: 'Government Departments' },
  { icon: '🌍', title: 'International Operations' },
  { icon: '🏗️', title: 'Hospitality Groups' },
];

const COMPANY_LOGOS = [
  'Nestlé', 'World Bank', 'FICCI', 'Liberty', 'RedTape', 'LG',
  'Fortis', 'Embassy of Spain', 'DLF', 'Philips', 'Micromax',
  'Jindal Steel', 'Ranbaxy', 'Singapore Tourism Board', 'Porsche', 'Oleev',
];

const PROCESS_STEPS = [
  { num: '01', title: 'Initial Consultation', body: 'We understand your event requirements, guest profile, cuisine preferences, and operational constraints.' },
  { num: '02', title: 'Menu Curation', body: 'Our culinary team builds a bespoke menu. You receive a detailed proposal with itemised pricing within 48 hours.' },
  { num: '03', title: 'Tasting Session', body: 'Experience the menu before you commit. Tasting sessions available Tuesday to Saturday by appointment.' },
  { num: '04', title: 'Event Day', body: 'A senior Embassy contact manages your event from setup to final service — no handoffs, full accountability.' },
];

export default function EventsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
      />
      <NavBar />
      <WhatsappButton />

      <main style={{ paddingTop: '82px' }}>

        {/* ── HERO ── */}
        <section style={{
          minHeight: '85svh', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'linear-gradient(160deg, #1A1A1A 0%, #1A0A0A 50%, #8B0000 100%)',
          position: 'relative', overflow: 'hidden', padding: 'var(--space-5xl) var(--space-xl)',
        }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 70%, rgba(177,18,38,0.2), transparent 55%)', pointerEvents: 'none' }} />
          <div id="events-hero-content" style={{ maxWidth: '900px', position: 'relative', zIndex: 2 }}>
            <ScriptEyebrow text="Event Catering" color="rgba(201,168,76,0.85)" />
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 6.5vw, 88px)', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.05, margin: 'var(--space-lg) 0 var(--space-xl)' }}>
              Events Remembered.<br />Catering Perfected.
            </h1>
            <p className="speakable" style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, maxWidth: '540px', marginBottom: 'var(--space-3xl)' }}>
              From diplomatic receptions to corporate galas. Trusted by embassies, government departments, and India&apos;s leading institutions since 1948.
            </p>
            <a href="#corporate-form"
              style={{ display: 'inline-block', fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.16em', fontWeight: 600, background: 'linear-gradient(135deg, #8B0000, #B11226)', color: '#FFFFFF', textDecoration: 'none', padding: '18px 44px', borderRadius: '2px' }}>
              Request a Quote
            </a>
          </div>
        </section>

        {/* ── EVENT TYPES ── */}
        <section style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4xl)' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(26,26,26,0.45)', textTransform: 'uppercase', marginBottom: 'var(--space-md)' }}>What We Cater</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                Every occasion. One standard.
              </h2>
            </div>
            <div className="event-grid">
              {EVENT_TYPES.map((e) => (
                <div key={e.title} className="event-card" style={{ padding: 'var(--space-2xl)', background: '#FAF7F2', borderRadius: '2px', borderTop: '2px solid rgba(177,18,38,0.2)', transition: 'border-color 0.3s ease' }}>
                  <div style={{ fontSize: '28px', marginBottom: 'var(--space-md)' }}>{e.icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: '6px' }}>{e.title}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'rgba(26,26,26,0.5)', letterSpacing: '0.04em' }}>{e.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CLIENT PORTFOLIO ── */}
        <section style={{ background: 'linear-gradient(135deg, #B11226, #8B0000)', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', marginBottom: 'var(--space-md)' }}>Our Clientele</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 600, color: '#FFFFFF', marginBottom: 'var(--space-lg)' }}>
              Trusted by institutions, governments, and embassies.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: 'var(--space-4xl)', maxWidth: '520px', margin: '0 auto var(--space-4xl)' }}>
              International operations in the Netherlands. Pan-India reach including Delhi and Kanpur. This is not a local caterer — it is a state-banquet tier operator.
            </p>
            <div className="client-grid">
              {CLIENT_TYPES.map((c) => (
                <div key={c.title} style={{ padding: 'var(--space-xl)', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '4px' }}>
                  <div style={{ fontSize: '28px', marginBottom: 'var(--space-sm)' }}>{c.icon}</div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 500, color: 'rgba(255,255,255,0.9)', letterSpacing: '0.04em' }}>{c.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── COMPANY LOGOS ── */}
        <section style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.22em', color: 'rgba(26,26,26,0.45)', textTransform: 'uppercase', marginBottom: 'var(--space-md)' }}>Events Delivered For</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: 'var(--space-lg)' }}>
              Brands That Trust Us.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(26,26,26,0.55)', lineHeight: 1.75, maxWidth: '520px', margin: '0 auto var(--space-4xl)' }}>
              From global corporations and government bodies to international embassies — our event catering has been chosen by the most discerning organisations.
            </p>
            <div className="company-logos-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(8, 1fr)',
              gap: 'var(--space-sm)',
            }}>
              {COMPANY_LOGOS.map((logo) => (
                <div key={logo} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 'var(--space-lg) var(--space-sm)',
                  background: '#FAF7F2',
                  border: '1px solid rgba(26,26,26,0.06)',
                  borderRadius: '4px',
                  minHeight: '76px',
                  transition: 'border-color 0.3s ease, transform 0.3s ease',
                }}>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: logo.length > 14 ? '10px' : '12px',
                    fontWeight: 600,
                    color: 'rgba(26,26,26,0.55)',
                    textAlign: 'center',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    lineHeight: 1.3,
                  }}>
                    {logo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4xl)' }}>
              <ScriptEyebrow text="How We Work" color="var(--color-primary)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                From first call to last course.
              </h2>
            </div>
            <div className="process-grid">
              {PROCESS_STEPS.map((step) => (
                <div key={step.num} style={{ position: 'relative', paddingLeft: 'var(--space-3xl)' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 600, color: 'rgba(177,18,38,0.15)', lineHeight: 1 }}>{step.num}</div>
                  <div style={{ paddingTop: 'var(--space-2xl)' }}>
                    <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: 'var(--space-sm)' }}>{step.title}</h3>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(26,26,26,0.6)', lineHeight: 1.75 }}>{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── LIVE GOOGLE REVIEWS PIPELINE INTEGRATION ── */}
        <GoogleReviews placeId="ChIJ89u9_pDeDDkR_0y0p2Xm-9I" maxReviews={3} />

        {/* ── LEGACY REVIEWS ARCHIVE FALLBACK ── */}
        <section style={{ background: '#FFFFFF', padding: '0 var(--space-xl) var(--space-5xl)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <TestimonialGrid theme="light" count={3} />
          </div>
        </section>

        {/* ── CORPORATE ENQUIRY FORM ── */}
        <section id="corporate-form" style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4xl)' }}>
              <ScriptEyebrow text="Get in Touch" color="var(--color-primary)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 600, color: 'var(--color-primary)', lineHeight: 1.1, marginBottom: 'var(--space-md)' }}>
                Request a Corporate Quote.
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.6)', lineHeight: 1.75 }}>
                Quotes provided within 24 business hours. Monday – Saturday, 9 AM – 8 PM.
              </p>
            </div>
            <div style={{ background: '#FFFFFF', padding: 'var(--space-3xl)', borderRadius: '4px', border: '1px solid rgba(26,26,26,0.08)' }}>
              <EnquiryForm defaultTab="corporate" />
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4xl)' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                Common Questions
              </h2>
            </div>
            <FAQAccordion faqs={CORE_FAQS.slice(0, 7)} theme="light" includeSchema={true} />
          </div>
        </section>

      </main>

      <Moment07Departure />

      <style dangerouslySetInnerHTML={{ __html: `
        .event-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-sm); }
        .event-card:hover { border-top-color: var(--color-primary) !important; }
        .client-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: var(--space-sm); }
        .process-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-2xl); }
        .company-logos-grid > div:hover { border-color: rgba(177,18,38,0.25) !important; transform: translateY(-2px); }
        
        @media (max-width: 1100px) { 
          .client-grid { grid-template-columns: repeat(3, 1fr); } 
          .process-grid { grid-template-columns: repeat(2, 1fr); } 
          .company-logos-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
        
        @media (max-width: 768px) { 
          .event-grid { grid-template-columns: 1fr 1fr; } 
          .client-grid { grid-template-columns: repeat(2, 1fr); } 
          .process-grid { grid-template-columns: 1fr; } 
          .company-logos-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }

        @media (max-width: 600px) {
          #events-hero-content {
            padding: 0 var(--space-lg) !important;
          }
          .event-grid { grid-template-columns: 1fr !important; }
          .company-logos-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      ` }} />
    </>
  );
}