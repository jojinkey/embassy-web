// EMBASSY CATERING — src/app/weddings/page.tsx — Optimized June 15, 2026
import type { Metadata } from 'next';
import NavBar from '@/components/primitives/NavBar';
import Moment07Departure from '@/components/Homepage/Moment07departure';
import EnquiryForm from '@/components/lead/EnquiryForm';
import TestimonialGrid from '@/components/shared/Testimonials';
import FAQAccordion, { WEDDING_FAQS } from '@/components/shared/FAQAccordion';
import GoogleReviews from '@/components/shared/GoogleReviews';
import WhatsappButton from '@/components/ui/WhatsappButton';
import ScriptEyebrow from '@/components/primitives/ScriptEyebrow';

export const metadata: Metadata = {
  title: 'Wedding Catering Delhi NCR | Premium Banquet & Live Counter Since 1948',
  description:
    "Award-winning luxury wedding catering in Delhi NCR since 1948. 10M+ guests served. Custom multi-cuisine menus, live counters, piping hot food. 100–5,000 guests. Starting ₹2,600/plate.",
  openGraph: {
    title: 'Wedding Catering Delhi NCR | The Embassy Catering Since 1948',
    description: "Delhi's most storied wedding caterer since 1948. 10M+ guests. Custom menus, live counters, one named contact for every event.",
  },
  alternates: {
    canonical: 'https://embassy-catering.netlify.app/weddings',
  },
};

// Wedding page structured data for SEO & AEO
const weddingSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://embassy-catering.netlify.app/weddings#service',
      name: 'Wedding Catering Delhi NCR',
      serviceType: 'Wedding Catering',
      description: 'Luxury wedding catering for 100–5,000 guests in Delhi NCR. Multi-cuisine menus including North Indian, Continental, Chinese, and regional specialties. Live counter stations, piping hot service guaranteed.',
      provider: { '@id': 'https://embassy-catering.netlify.app/#organization' },
      areaServed: { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
      offers: {
        '@type': 'Offer',
        priceSpecification: [
          { '@type': 'PriceSpecification', price: '2600', priceCurrency: 'INR', name: 'Vegetarian per plate (starting)' },
          { '@type': 'PriceSpecification', price: '2800', priceCurrency: 'INR', name: 'Non-Vegetarian per plate (starting)' },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://embassy-catering.netlify.app' },
        { '@type': 'ListItem', position: 2, name: 'Wedding Catering', item: 'https://embassy-catering.netlify.app/weddings' },
      ],
    },
  ],
};

const MENU_SECTIONS = [
  {
    title: 'Starters — Vegetarian',
    items: ['Paneer Tikka', 'Dahi Ke Sholay', 'Hara Bhara Kebab', 'Corn Cheese Balls', 'Mushroom Galawat', 'Raj Kachori', 'Palak Patta Chaat', 'Aloo Tikki'],
  },
  {
    title: 'Starters — Non-Vegetarian',
    items: ['Murgh Malai Tikka', 'Seekh Kebab', 'Achari Gosht Tikka', 'Fish Amritsari', 'Prawn Hariyali', 'Tangdi Kebab'],
  },
  {
    title: 'Live Counter Stations',
    items: ['Dimsum Counter (Assorted Varieties)', 'Sushi Bar (Vegetarian & Non-Veg)', 'Pizza Station (Wood-Fired)', 'Taco Station', 'Live Chaat Counter', 'Dosa & Idli Live Station'],
  },
  {
    title: 'Main Course',
    items: ['Dal Makhani', 'Butter Chicken', 'Rogan Josh', 'Vegetable Biryani / Gosht Biryani', 'Paneer Lababdar', 'Chettinad Curry', 'Bengali Maacher Jhol (on request)', 'Continental Selection', 'Mughlai Qorma'],
  },
  {
    title: 'Desserts',
    items: ['Gulab Jamun', 'Rasmalai', 'Gajar Ka Halwa', 'Phirni', 'Assorted Mithai Station', 'Continental Pastry Selection', 'Live Jalebi Counter', 'Ice Cream & Kulfi Station'],
  },
];

const DIFFERENTIATORS = [
  { icon: '🔥', title: 'Piping Hot. Every Course.', body: 'Our operational standards guarantee hot food at any hour — our clients have praised us at 4am. Always.' },
  { icon: '👤', title: 'One Named Contact. Always.', body: 'Sandeep, Pranay, or Ashish — a senior person is accountable for your event from first call to final service.' },
  { icon: '🍽️', title: 'Built From Scratch.', body: 'Every menu is customised for your family. Bengali specialties, dietary requirements, regional cuisines — all built to brief.' },
  { icon: '🏛️', title: '75 Years of Weddings.', body: 'Since 1948, Embassy has served tens of millions of guests. Your wedding joins a lineage of celebrations.' },
  { icon: '📅', title: 'Books 14–18 Months Ahead.', body: 'Premium dates fill early. We recommend enquiring as soon as your date is confirmed.' },
];

export default function WeddingsPage() {
  return (
    <>
      <NavBar />
      <WhatsappButton />

      <main style={{ paddingTop: '82px' }}>

        {/* ── HERO ── */}
        <section style={{
          minHeight: '90svh', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'linear-gradient(170deg, #1A1A1A 0%, #2A0808 60%, #8B0000 100%)',
          position: 'relative', overflow: 'hidden', padding: 'var(--space-5xl) var(--space-xl)',
        }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 80%, rgba(177,18,38,0.25), transparent 60%)', pointerEvents: 'none' }} />
          <div id="weddings-hero-content" style={{ textAlign: 'center', position: 'relative', zIndex: 2, maxWidth: '800px' }}>
            <ScriptEyebrow text="Wedding Catering" color="rgba(201,168,76,0.9)" />
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 7vw, 96px)', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.05, margin: 'var(--space-lg) 0 var(--space-xl)' }}>
              Your Wedding.<br />Our Legacy.
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'rgba(255,255,255,0.68)', lineHeight: 1.8, maxWidth: '520px', margin: '0 auto var(--space-3xl)' }}>
              Delhi's original luxury caterer. Since 1948. Serving 100 to 5,000 guests with the same uncompromising standard.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-lg)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="#enquiry-form"
                style={{ display: 'inline-block', fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.16em', fontWeight: 600, background: 'linear-gradient(135deg, #8B0000, #B11226)', color: '#FFFFFF', textDecoration: 'none', padding: '18px 40px', borderRadius: '2px' }}>
                Check Your Date
              </a>
              <a href="#menu-section"
                style={{ display: 'inline-block', fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.16em', fontWeight: 500, background: 'transparent', color: 'rgba(255,255,255,0.85)', textDecoration: 'none', padding: '18px 40px', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '2px' }}>
                Explore the Menu
              </a>
            </div>
          </div>
        </section>

        {/* ── DIFFERENTIATORS ── */}
        <section style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4xl)' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(26,26,26,0.45)', textTransform: 'uppercase', marginBottom: 'var(--space-md)' }}>The Embassy Promise</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 600, color: 'var(--color-primary)' }}>
                Why families choose Embassy for their most important day.
              </h2>
            </div>
            <div className="diff-grid">
              {DIFFERENTIATORS.map((d) => (
                <div key={d.title} style={{ padding: 'var(--space-2xl)', borderTop: '2px solid var(--color-primary)', background: '#FAF7F2' }}>
                  <div style={{ fontSize: '28px', marginBottom: 'var(--space-md)' }}>{d.icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(18px, 1.6vw, 22px)', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: 'var(--space-sm)', lineHeight: 1.3 }}>{d.title}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(26,26,26,0.62)', lineHeight: 1.75 }}>{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SAMPLE MENU ── */}
        <section id="menu-section" style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4xl)' }}>
              <ScriptEyebrow text="The Menu" color="var(--color-primary)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 600, color: 'var(--color-text-dark)' }}>A Taste of What We Offer.</h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(26,26,26,0.55)', marginTop: 'var(--space-md)', lineHeight: 1.7 }}>
                This is a representative sample. Every menu is built from scratch for your event.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {MENU_SECTIONS.map((section) => (
                <details key={section.title} style={{ background: '#FFFFFF', borderRadius: '2px' }}>
                  <summary style={{
                    padding: 'var(--space-xl) var(--space-2xl)',
                    fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600,
                    letterSpacing: '0.1em', textTransform: 'uppercase',
                    color: 'var(--color-text-dark)', cursor: 'pointer', listStyle: 'none',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    borderLeft: '3px solid var(--color-primary)',
                  }}>
                    {section.title}
                    <span style={{ color: 'var(--color-primary)', fontSize: '20px', fontWeight: 300, lineHeight: 1 }}>+</span>
                  </summary>
                  <div style={{ padding: 'var(--space-lg) var(--space-2xl) var(--space-xl)', borderTop: '1px solid rgba(26,26,26,0.06)' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {section.items.map((item) => (
                        <span key={item} style={{
                          fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(26,26,26,0.7)',
                          padding: '6px 14px', border: '1px solid rgba(26,26,26,0.1)', borderRadius: '20px',
                          background: '#FAF7F2',
                        }}>{item}</span>
                      ))}
                    </div>
                  </div>
                </details>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 'var(--space-3xl)', padding: 'var(--space-2xl)', background: '#FFFFFF', borderRadius: '2px', border: '1px solid rgba(26,26,26,0.08)' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(26,26,26,0.6)', marginBottom: 'var(--space-lg)', lineHeight: 1.7 }}>
                300+ dishes across 12 cuisine categories. The full menu is available on enquiry.
              </p>
              <a href="#enquiry-form"
                style={{ display: 'inline-block', fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.14em', fontWeight: 600, background: 'linear-gradient(135deg, #8B0000, #B11226)', color: '#FFFFFF', textDecoration: 'none', padding: '16px 36px', borderRadius: '2px' }}>
                Request the Full Menu →
              </a>
            </div>
          </div>
        </section>

        {/* ── PRICING BAND ── */}
        <section style={{ background: 'linear-gradient(135deg, #B11226, #8B0000)', padding: 'var(--space-4xl) var(--space-xl)' }}>
          <div className="pricing-band-grid" style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2xl)', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 'var(--space-xl)', flexWrap: 'wrap' }}>
              {[{ label: 'Vegetarian', price: '₹2,600', sub: 'per plate, starting' }, { label: 'Non-Vegetarian', price: '₹2,800', sub: 'per plate, starting' }].map((p) => (
                <div key={p.label} style={{ flex: 1, minWidth: '160px', padding: 'var(--space-xl)', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.2)' }}>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.14em', color: 'rgba(255,255,255,0.6)', marginBottom: 'var(--space-sm)', textTransform: 'uppercase' }}>{p.label}</p>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '36px', fontWeight: 600, color: '#C9A84C', lineHeight: 1 }}>{p.price}</p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>{p.sub}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 2.5vw, 32px)', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.3, marginBottom: 'var(--space-md)' }}>
                Packages tailored to your event.
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, marginBottom: 'var(--space-xl)' }}>
                Final pricing depends on guest count, chosen cuisines, live counter stations, and service requirements. We provide a precise quote within 48 hours.
              </p>
              <a href="#enquiry-form"
                style={{ display: 'inline-block', fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.14em', fontWeight: 600, background: '#FFFFFF', color: 'var(--color-primary)', textDecoration: 'none', padding: '16px 32px', borderRadius: '2px' }}>
                Request Your Quote
              </a>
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

        {/* ── LEAD CAPTURE FORM ── */}
        <section id="enquiry-form" style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4xl)' }}>
              <ScriptEyebrow text="Reserve Your Date" color="var(--color-primary)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 600, color: 'var(--color-primary)', lineHeight: 1.1, marginBottom: 'var(--space-md)' }}>
                Is Your Date Available?
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.6)', lineHeight: 1.75 }}>
                Embassy books 14–18 months ahead for premium dates. The earlier you enquire, the better.
              </p>
            </div>
            <div style={{ background: '#FFFFFF', padding: 'var(--space-3xl)', borderRadius: '4px', border: '1px solid rgba(26,26,26,0.08)' }}>
              <EnquiryForm defaultTab="wedding" />
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4xl)' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3vw, 44px)', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                Frequently Asked Questions
              </h2>
            </div>
            <FAQAccordion faqs={WEDDING_FAQS} theme="light" includeSchema={true} />
          </div>
        </section>

      </main>

      <Moment07Departure />

      <style dangerouslySetInnerHTML={{ __html: `
        .diff-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-sm); }
        @media (max-width: 900px) { .diff-grid { grid-template-columns: 1fr; } }
        @media (min-width: 600px) and (max-width: 900px) { .diff-grid { grid-template-columns: 1fr 1fr; } }
        
        @media (max-width: 600px) {
          .diff-grid {
            grid-template-columns: 1fr !important;
          }
          /* Hero padding */
          #weddings-hero-content {
            padding: 0 var(--space-lg) !important;
          }
          /* Pricing band stack */
          .pricing-band-grid {
            grid-template-columns: 1fr !important;
          }
        }
      ` }} />
    </>
  );
}