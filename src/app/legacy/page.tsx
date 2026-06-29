// EMBASSY CATERING — src/app/legacy/page.tsx — About Us Page
import type { Metadata } from 'next';
import NavBar from '@/components/primitives/NavBar';
import Moment07Departure from '@/components/Homepage/Moment07departure';
import WhatsappButton from '@/components/ui/WhatsappButton';
import ScriptEyebrow from '@/components/primitives/ScriptEyebrow';

export const metadata: Metadata = {
  title: 'About Us | The Embassy Catering — Since 1948 — 75+ Years of Heritage',
  description:
    "The Embassy Catering — Delhi's original luxury caterer since 1948. Founded by Mr. Pranay Bahl, 25,000+ weddings, 50+ cuisines, 6,000+ dishes. A proud part of Tasteshop Private Limited.",
  alternates: {
    canonical: 'https://embassy-catering.netlify.app/legacy',
  },
};

// About Us page schema for SEO & AEO
const legacySchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': 'https://embassy-catering.netlify.app/legacy#aboutpage',
      name: 'About Us | The Embassy Catering Since 1948',
      description: "The history of The Embassy Catering — Delhi's original luxury caterer since 1948. 75+ years of heritage, 25,000+ weddings, a proud part of Tasteshop Private Limited.",
      about: { '@id': 'https://embassy-catering.netlify.app/#organization' },
      url: 'https://embassy-catering.netlify.app/legacy',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://embassy-catering.netlify.app' },
        { '@type': 'ListItem', position: 2, name: 'About Us', item: 'https://embassy-catering.netlify.app/legacy' },
      ],
    },
  ],
};

const CLIENT_LOGOS = [
  'Embassy of Spain', 'DLF', 'Philips', 'Liberty', 'Micromax',
  'Jindal Steel', 'LG', 'Fortis', 'Ranbaxy', 'Singapore Tourism Board',
  'Porsche', 'Oleev',
];

export default function LegacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(legacySchema) }}
      />
      <NavBar />
      <WhatsappButton />

      <main style={{ paddingTop: '82px' }}>

        {/* ── HERO ── */}
        <section style={{
          minHeight: '80svh', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'linear-gradient(160deg, #1A1A1A 0%, #2A0808 60%, #8B0000 100%)',
          position: 'relative', overflow: 'hidden', padding: 'var(--space-5xl) var(--space-xl)',
        }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 80%, rgba(177,18,38,0.25), transparent 60%)', pointerEvents: 'none' }} />
          <div style={{ textAlign: 'center', position: 'relative', zIndex: 2, maxWidth: '800px' }}>
            <ScriptEyebrow text="About Us" color="rgba(201,168,76,0.9)" />
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 7vw, 96px)', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.05, margin: 'var(--space-lg) 0 var(--space-xl)' }}>
              A Legacy Built on<br />Trust & Excellence.
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'rgba(255,255,255,0.68)', lineHeight: 1.8, maxWidth: '520px', margin: '0 auto' }}>
              Over seven decades of crafting unforgettable moments — from intimate gatherings to grand celebrations of over 5,000 guests.
            </p>
          </div>
        </section>

        {/* ── THE STORY ── */}
        <section style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div className="about-story-grid" style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5xl)', alignItems: 'start' }}>
            
            {/* TEXT COLUMN */}
            <div>
              <ScriptEyebrow text="Our Story" color="var(--color-primary)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 600, color: 'var(--color-text-dark)', lineHeight: 1.2, margin: 'var(--space-lg) 0 var(--space-xl)' }}>
                From Connaught Place to the World.
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.7)', lineHeight: 1.85 }}>
                  The story of The Embassy began in <strong style={{ color: 'var(--color-primary)', fontWeight: 600 }}>1948</strong>, when the iconic <strong style={{ color: 'var(--color-text-dark)', fontWeight: 600 }}>Embassy Restaurant</strong> first opened its doors in the heart of Connaught Place, New Delhi. Founded on a vision of timeless hospitality and exceptional food, it quickly became a landmark for generations, serving everyone from families and food lovers to diplomats, dignitaries and leaders.
                </p>
                
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.7)', lineHeight: 1.85 }}>
                  Over the decades, under the stewardship of <strong style={{ color: 'var(--color-text-dark)', fontWeight: 600 }}>Mr. Pranay Bahl</strong>, Embassy evolved beyond a celebrated restaurant into one of India&apos;s most respected and enduring catering legacies. Built on over <strong style={{ color: 'var(--color-primary)', fontWeight: 600 }}>75 years of culinary excellence</strong>, Embassy Catering today stands as a symbol of trust, scale and sophistication in the hospitality industry.
                </p>
                
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.7)', lineHeight: 1.85 }}>
                  Having successfully catered <strong style={{ color: 'var(--color-text-dark)', fontWeight: 600 }}>25,000+ weddings, private celebrations like birthdays, anniversaries and large-scale corporate events</strong>, Embassy has had the privilege of serving an esteemed clientele including <strong style={{ color: 'var(--color-text-dark)', fontWeight: 600 }}>Chief Ministers, judiciary members, foreign embassies, political leaders, global organisations and leading corporates</strong> such as Nestlé, World Bank, FICCI, Liberty, RedTape, LG, Fortis and more.
                </p>
                
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.7)', lineHeight: 1.85 }}>
                  With expertise spanning <strong style={{ color: 'var(--color-primary)', fontWeight: 600 }}>50+ cuisines</strong> and a repertoire of over <strong style={{ color: 'var(--color-primary)', fontWeight: 600 }}>6,000 dishes</strong>, we curate experiences that are as diverse as they are memorable — from intimate gatherings to grand celebrations of over <strong style={{ color: 'var(--color-primary)', fontWeight: 600 }}>5,000 guests</strong>, across India and internationally.
                </p>
              </div>
            </div>
            
            {/* FOUNDER CARD */}
            <div style={{ position: 'sticky', top: '120px' }}>
              <div style={{
                background: '#FAF7F2',
                border: '1px solid rgba(177,18,38,0.12)',
                borderRadius: '4px',
                overflow: 'hidden',
              }}>
                {/* Founder Image Placeholder */}
                <div style={{
                  width: '100%',
                  aspectRatio: '4/5',
                  background: 'linear-gradient(145deg, #2A0808, #5A1A1A)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}>
                  <div style={{
                    textAlign: 'center',
                    color: 'rgba(255,255,255,0.5)',
                  }}>
                    <div style={{ fontSize: '64px', marginBottom: 'var(--space-md)' }}>👤</div>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                      Founder&apos;s Portrait
                    </p>
                  </div>
                </div>
                <div style={{ padding: 'var(--space-xl) var(--space-2xl)', textAlign: 'center' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: '4px' }}>
                    Pranay Bahl
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.2em', color: 'var(--color-primary)', textTransform: 'uppercase', fontWeight: 600 }}>
                    Founder & Managing Director
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TASTESHOP GROUP ── */}
        <section style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <ScriptEyebrow text="The Group" color="var(--color-primary)" />
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 600, color: 'var(--color-text-dark)', lineHeight: 1.2, marginBottom: 'var(--space-xl)' }}>
              A Proud Part of Tasteshop Private Limited.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.65)', lineHeight: 1.85, maxWidth: '680px', margin: '0 auto var(--space-3xl)' }}>
              Today, Embassy Catering is a proud part of <strong style={{ color: 'var(--color-text-dark)', fontWeight: 600 }}>Tasteshop Private Limited</strong> — a hospitality group behind acclaimed brands. Together, the group blends legacy with innovation, creating experiences rooted in heritage yet designed for the modern guest.
            </p>

            {/* BRANDS GRID */}
            <div className="brands-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-4xl)' }}>
              {[
                { name: 'Kampai', desc: 'Modern Asian' },
                { name: 'Basque', desc: 'Spanish Cuisine' },
                { name: 'The Cocktail Collective', desc: 'Mixology' },
                { name: 'The Embassy Restaurant', desc: 'Heritage Dining' },
                { name: 'Embassy Catering', desc: 'Luxury Catering' },
              ].map((brand) => (
                <div key={brand.name} style={{
                  background: '#FFFFFF',
                  padding: 'var(--space-xl) var(--space-md)',
                  borderRadius: '4px',
                  border: '1px solid rgba(26,26,26,0.08)',
                  textAlign: 'center',
                  transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                }}>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: '4px' }}>
                    {brand.name}
                  </h4>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'rgba(26,26,26,0.45)', letterSpacing: '0.08em' }}>
                    {brand.desc}
                  </p>
                </div>
              ))}
            </div>

            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.65)', lineHeight: 1.85, fontStyle: 'italic', maxWidth: '640px', margin: '0 auto' }}>
              At Embassy Catering, we believe food is more than a service — it is tradition, celebration and storytelling. And for over seven decades, we&apos;ve been crafting unforgettable moments, one plate at a time!
            </p>
          </div>
        </section>

        {/* ── STATS / AUTHORITY ── */}
        <section style={{ background: 'linear-gradient(135deg, #B11226, #8B0000)', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div className="stats-grid">
              {[
                { number: '75+', label: 'Years of Heritage' },
                { number: '25,000+', label: 'Weddings Catered' },
                { number: '6,000+', label: 'Signature Dishes' },
                { number: '50+', label: 'Global Cuisines' },
              ].map((stat) => (
                <div key={stat.label} style={{ textAlign: 'center', padding: 'var(--space-2xl) 0' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(42px, 5.5vw, 68px)', fontWeight: 600, color: '#C9A84C', lineHeight: 1, marginBottom: 'var(--space-md)' }}>
                    {stat.number}
                  </div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TRUSTED BY / CLIENT LOGOS ── */}
        <section style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
            <ScriptEyebrow text="Trusted By" color="var(--color-primary)" />
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: 'var(--space-lg)' }}>
              Serving India&apos;s Most Esteemed Clientele.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(26,26,26,0.55)', lineHeight: 1.75, maxWidth: '520px', margin: '0 auto var(--space-4xl)' }}>
              From global corporations and government institutions to foreign embassies and leading brands.
            </p>
            
            <div className="logos-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gap: 'var(--space-md)',
            }}>
              {CLIENT_LOGOS.map((logo) => (
                <div key={logo} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 'var(--space-xl) var(--space-md)',
                  background: '#FAF7F2',
                  border: '1px solid rgba(26,26,26,0.06)',
                  borderRadius: '4px',
                  minHeight: '88px',
                  transition: 'border-color 0.3s ease, transform 0.3s ease',
                }}>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: logo.length > 15 ? '11px' : '13px',
                    fontWeight: 600,
                    color: 'rgba(26,26,26,0.55)',
                    textAlign: 'center',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    lineHeight: 1.4,
                  }}>
                    {logo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)', textAlign: 'center' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: 'var(--space-lg)' }}>
              Begin Your Celebration With Us.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.6)', lineHeight: 1.75, marginBottom: 'var(--space-3xl)' }}>
              Whether it&apos;s an intimate gathering or a grand wedding celebration, let Embassy Catering craft an experience rooted in over seven decades of culinary excellence.
            </p>
            <a href="/contact"
              style={{ display: 'inline-block', fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.16em', fontWeight: 600, background: 'linear-gradient(135deg, #8B0000, #B11226)', color: '#FFFFFF', textDecoration: 'none', padding: '18px 40px', borderRadius: '2px' }}>
              Plan Your Event With Us
            </a>
          </div>
        </section>

      </main>

      <Moment07Departure />

      <style dangerouslySetInnerHTML={{ __html: `
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-xl); }
        
        .logos-grid > div:hover { border-color: rgba(177,18,38,0.25) !important; transform: translateY(-2px); }
        
        @media (max-width: 900px) { 
          .stats-grid { grid-template-columns: repeat(2, 1fr); gap: var(--space-3xl) var(--space-xl); }
          .about-story-grid { grid-template-columns: 1fr !important; }
          .brands-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .logos-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
        @media (max-width: 600px) { 
          .stats-grid { grid-template-columns: 1fr; }
          .brands-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .logos-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      ` }} />
    </>
  );
}