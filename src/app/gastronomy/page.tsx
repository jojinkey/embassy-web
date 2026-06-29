// EMBASSY CATERING — src/app/gastronomy/page.tsx — Menu Page (Renamed from Gastronomy)
import type { Metadata } from 'next';
import NavBar from '@/components/primitives/NavBar';
import Moment07Departure from '@/components/Homepage/Moment07departure';
import WhatsappButton from '@/components/ui/WhatsappButton';
import ScriptEyebrow from '@/components/primitives/ScriptEyebrow';
import MenuDownloadCapture from '@/components/lead/MenuDownloadCapture';

export const metadata: Metadata = {
  title: 'Menu | 6,000+ Dishes Across 50+ Cuisines | The Embassy Catering',
  description:
    '6,000+ dishes across 50+ global and regional cuisines. Live culinary counters including Sushi, Dim Sum, Teppanyaki, Tandoor Grills, and more. Explore the Embassy Catering menu.',
  alternates: {
    canonical: 'https://embassy-catering.netlify.app/gastronomy',
  },
};

// Menu page schema for SEO & AEO
const menuSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://embassy-catering.netlify.app/gastronomy#service',
      name: 'Multi-Cuisine Catering Menu',
      serviceType: 'Multi-Cuisine Catering',
      description: '6,000+ dishes across 50+ global and regional cuisines. Live culinary counters including Sushi, Dim Sum, Teppanyaki, Pasta, Modern Chaat, Tandoor Grills and bespoke speciality counters.',
      provider: { '@id': 'https://embassy-catering.netlify.app/#organization' },
      areaServed: { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://embassy-catering.netlify.app' },
        { '@type': 'ListItem', position: 2, name: 'Menu', item: 'https://embassy-catering.netlify.app/gastronomy' },
      ],
    },
  ],
};

const CUISINE_CATEGORIES = [
  {
    region: 'Indian Cuisine',
    color: '#8B0000',
    cuisines: [
      { name: 'North Indian', icon: '🍛' },
      { name: 'Mughlai & Frontier Cuisine', icon: '👑' },
      { name: 'Punjabi Classics', icon: '🫓' },
      { name: 'Awadhi Cuisine', icon: '🍖' },
      { name: 'Kashmiri Wazwan', icon: '🏔️' },
      { name: 'Delhi Heritage Cuisine', icon: '🏛️' },
      { name: 'South Indian', icon: '🥥' },
      { name: 'Coastal Indian Specialities', icon: '🐟' },
      { name: 'Gujarati & Rajasthani Fare', icon: '🌵' },
      { name: 'Bengali Cuisine', icon: '🐠' },
      { name: 'Goan Cuisine', icon: '🌴' },
    ],
  },
  {
    region: 'Continental & European',
    color: '#1A1A1A',
    cuisines: [
      { name: 'Continental European', icon: '🥗' },
      { name: 'Italian', icon: '🍝' },
      { name: 'French-inspired Menus', icon: '🥐' },
      { name: 'Mediterranean', icon: '🫒' },
      { name: 'Spanish Tapas & Small Plates', icon: '🍷' },
      { name: 'Modern European', icon: '🍽️' },
    ],
  },
  {
    region: 'Pan-Asian',
    color: '#2A2A1A',
    cuisines: [
      { name: 'Chinese', icon: '🥟' },
      { name: 'Japanese', icon: '🍱' },
      { name: 'Thai', icon: '🥜' },
      { name: 'Korean', icon: '🍜' },
      { name: 'Vietnamese', icon: '🍲' },
      { name: 'Singaporean & Malaysian', icon: '🌶️' },
    ],
  },
  {
    region: 'Middle Eastern',
    color: '#3A2A1A',
    cuisines: [
      { name: 'Lebanese', icon: '🧆' },
      { name: 'Turkish & Middle Eastern', icon: '🫖' },
    ],
  },
  {
    region: 'Americas',
    color: '#2A1A0A',
    cuisines: [
      { name: 'Mexican', icon: '🌮' },
      { name: 'Tex-Mex', icon: '🫔' },
      { name: 'American Grill & Barbecue', icon: '🔥' },
    ],
  },
  {
    region: 'Specialty & Dietary',
    color: '#1A2A1A',
    cuisines: [
      { name: 'Global Fusion Cuisine', icon: '🌍' },
      { name: 'Artisanal Bakery & Desserts', icon: '🧁' },
      { name: 'Canapés & Hors d\'oeuvres', icon: '🥂' },
      { name: 'Wellness-focused & Custom Dietary Menus', icon: '🥬' },
      { name: 'Jain, Satvik & Fasting Menus', icon: '🪷' },
      { name: 'Vegan & Plant-based Menus', icon: '🌱' },
    ],
  },
];

const LIVE_COUNTERS = [
  { name: 'Sushi Counter', icon: '🍣' },
  { name: 'Dim Sum Station', icon: '🥟' },
  { name: 'Teppanyaki Grill', icon: '🔥' },
  { name: 'Live Pasta Station', icon: '🍝' },
  { name: 'Modern Chaat Counter', icon: '🫙' },
  { name: 'Tandoor Grills', icon: '🍖' },
  { name: 'Dal Meat Counters', icon: '🍛' },
  { name: 'Raan Station', icon: '🍗' },
  { name: 'Regional Indian Kitchens', icon: '🏠' },
  { name: 'Bespoke Speciality Counters', icon: '⭐' },
];

export default function MenuPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
      />
      <NavBar />
      <WhatsappButton />

      <main style={{ paddingTop: '82px' }}>

        {/* ── HERO ── */}
        <section style={{
          minHeight: '80svh', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'linear-gradient(160deg, #1A1A1A 0%, #2A1A0A 55%, #5A2A00 100%)',
          position: 'relative', overflow: 'hidden', padding: 'var(--space-5xl) var(--space-xl)',
        }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 40%, rgba(201,168,76,0.1), transparent 55%)', pointerEvents: 'none' }} />
          <div id="menu-hero-content" style={{ maxWidth: '800px', textAlign: 'center', position: 'relative', zIndex: 2 }}>
            <ScriptEyebrow text="Menu" color="rgba(201,168,76,0.9)" />
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 6.5vw, 88px)', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.05, margin: 'var(--space-lg) 0 var(--space-xl)' }}>
              Food at the Heart of<br />Every Celebration.
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'rgba(255,255,255,0.62)', lineHeight: 1.8, maxWidth: '580px', margin: '0 auto var(--space-3xl)' }}>
              With a repertoire of over <strong style={{ color: '#C9A84C' }}>6,000 dishes</strong> across <strong style={{ color: '#C9A84C' }}>50+ global and regional cuisines</strong>, our culinary philosophy blends heritage, innovation and impeccable craftsmanship.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="#menu-download" style={{ display: 'inline-block', fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.16em', fontWeight: 600, background: 'linear-gradient(135deg, #8B0000, #B11226)', color: '#FFFFFF', textDecoration: 'none', padding: '18px 40px', borderRadius: '2px' }}>
                Request Full Menu
              </a>
              <a href="#cuisines" style={{ display: 'inline-block', fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.16em', fontWeight: 500, background: 'transparent', color: 'rgba(255,255,255,0.82)', textDecoration: 'none', padding: '18px 40px', border: '1px solid rgba(255,255,255,0.25)', borderRadius: '2px' }}>
                Explore Cuisines
              </a>
            </div>
          </div>
        </section>

        {/* ── CULINARY PHILOSOPHY ── */}
        <section style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div className="philosophy-grid" style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5xl)', alignItems: 'center' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.22em', color: 'rgba(26,26,26,0.45)', textTransform: 'uppercase', marginBottom: 'var(--space-lg)' }}>Our Culinary Philosophy</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 600, color: 'var(--color-text-dark)', lineHeight: 1.2, marginBottom: 'var(--space-xl)' }}>
                Heritage, innovation and impeccable craftsmanship.
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.62)', lineHeight: 1.85, marginBottom: 'var(--space-lg)' }}>
                At Embassy Catering, food is at the heart of every celebration. From timeless North Indian classics and slow-cooked signature recipes to contemporary global flavours, every menu is thoughtfully curated to suit the occasion.
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.62)', lineHeight: 1.85 }}>
                Whether it&apos;s an intimate gathering or a grand wedding celebration, our chefs craft menus that are personalised, memorable and rooted in over seven decades of culinary excellence.
              </p>
            </div>
            <div style={{ background: '#FAF7F2', padding: 'var(--space-3xl)', borderRadius: '4px', borderLeft: '4px solid var(--color-primary)' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 2.2vw, 28px)', fontStyle: 'italic', color: 'var(--color-text-dark)', lineHeight: 1.6, marginBottom: 'var(--space-xl)' }}>
                &ldquo;They had a great variety of dishes in different cuisines. Everyone loved the food. One can fall short of words to express the taste.&rdquo;
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', letterSpacing: '0.08em', color: 'rgba(26,26,26,0.5)' }}>
                Vikram T. · Multi-Function Event · WeddingWire
              </p>
            </div>
          </div>
        </section>

        {/* ── LIVE CULINARY COUNTERS ── */}
        <section style={{ background: 'linear-gradient(135deg, #B11226, #8B0000)', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4xl)' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginBottom: 'var(--space-md)' }}>Live Culinary Counters</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 600, color: '#FFFFFF' }}>
                Theatre, freshness & unforgettable dining.
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(255,255,255,0.6)', maxWidth: '580px', margin: 'var(--space-md) auto 0', lineHeight: 1.75 }}>
                Our catering experiences are elevated through immersive live culinary counters, bringing theatre and freshness to every event. Guests indulge in interactive stations designed to create unforgettable dining experiences.
              </p>
            </div>
            <div className="live-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 'var(--space-md)' }}>
              {LIVE_COUNTERS.map((counter) => (
                <div key={counter.name} style={{ padding: 'var(--space-xl)', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '4px', textAlign: 'center', transition: 'background 0.3s ease' }}>
                  <div style={{ fontSize: '32px', marginBottom: 'var(--space-sm)' }}>{counter.icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.4 }}>{counter.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CUISINE CATALOGUE ── */}
        <section id="cuisines" style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-5xl)' }}>
              <ScriptEyebrow text="Our Cuisines" color="var(--color-primary)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                50+ Cuisines. 6,000+ Dishes.
              </h2>
            </div>

            {CUISINE_CATEGORIES.map((cat) => (
              <div key={cat.region} style={{ marginBottom: 'var(--space-4xl)' }}>
                <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.45)', marginBottom: 'var(--space-xl)', paddingBottom: 'var(--space-md)', borderBottom: '1px solid rgba(26,26,26,0.1)' }}>
                  {cat.region}
                </h3>
                <div className="cuisine-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-sm)' }}>
                  {cat.cuisines.map((cuisine) => (
                    <div key={cuisine.name} style={{
                      background: '#FFFFFF',
                      padding: 'var(--space-lg) var(--space-md)',
                      borderRadius: '2px',
                      border: '1px solid rgba(26,26,26,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-sm)',
                      transition: 'border-color 0.3s ease, transform 0.3s ease',
                    }}>
                      <span style={{ fontSize: '22px', flexShrink: 0 }}>{cuisine.icon}</span>
                      <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: 'var(--color-text-dark)', lineHeight: 1.3 }}>{cuisine.name}</h4>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── MENU DOWNLOAD LEAD MAGNET ── */}
        <section id="menu-download" style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
            <ScriptEyebrow text="The Menu Compendium" color="var(--color-primary)" />
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 600, color: 'var(--color-primary)', lineHeight: 1.1, margin: 'var(--space-lg) 0 var(--space-md)' }}>
              Receive the Full Menu.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.6)', lineHeight: 1.75, marginBottom: 'var(--space-3xl)' }}>
              6,000+ dishes across 50+ cuisine categories. The complete Embassy menu compendium, sent directly to your inbox.
            </p>
            <div style={{ background: '#FAF7F2', padding: 'var(--space-3xl)', borderRadius: '4px', border: '1px solid rgba(26,26,26,0.08)' }}>
              <MenuDownloadCapture />
            </div>
          </div>
        </section>

        {/* ── TASTING CTA ── */}
        <section style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)', textAlign: 'center' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.22em', color: 'rgba(26,26,26,0.45)', textTransform: 'uppercase', marginBottom: 'var(--space-lg)' }}>Before You Commit</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: 'var(--space-lg)' }}>
              Experience the menu first.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.6)', lineHeight: 1.75, marginBottom: 'var(--space-3xl)' }}>
              Embassy offers private tasting sessions for prospective clients, by appointment.<br />
              Tuesday to Saturday · 10 AM – 4 PM.
            </p>
            <a href="/contact?type=tasting"
              style={{ display: 'inline-block', fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.16em', fontWeight: 600, background: 'linear-gradient(135deg, #8B0000, #B11226)', color: '#FFFFFF', textDecoration: 'none', padding: '18px 48px', borderRadius: '2px' }}>
              Request a Tasting Session
            </a>
          </div>
        </section>

      </main>

      <Moment07Departure />

      <style dangerouslySetInnerHTML={{ __html: `
        .cuisine-grid > div:hover { border-color: rgba(177,18,38,0.3) !important; transform: translateY(-1px); }
        .live-grid > div:hover { background: rgba(255,255,255,0.14) !important; }
        
        @media (max-width: 1100px) {
          .live-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 900px) { 
          .cuisine-grid { grid-template-columns: repeat(3, 1fr) !important; } 
          .live-grid { grid-template-columns: repeat(2, 1fr) !important; } 
          .philosophy-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) { 
          #menu-hero-content { padding: 0 var(--space-lg) !important; }
          .cuisine-grid { grid-template-columns: repeat(2, 1fr) !important; } 
          .live-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      ` }} />
    </>
  );
}