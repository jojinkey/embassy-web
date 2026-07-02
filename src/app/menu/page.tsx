// EMBASSY CATERING — src/app/menu/page.tsx — Menu Page
import type { Metadata } from 'next';
import NavBar from '@/components/primitives/NavBar';
import Moment07Departure from '@/components/Homepage/Moment07departure';
import WhatsappButton from '@/components/ui/WhatsappButton';
import ScriptEyebrow from '@/components/primitives/ScriptEyebrow';
import MenuDownloadCapture from '@/components/lead/MenuDownloadCapture';
import ButtonPrimary from '@/components/primitives/ButtonPrimary';
import ButtonSecondary from '@/components/primitives/ButtonSecondary';

export const metadata: Metadata = {
  title: 'Menu | 6,000+ Dishes Across 50+ Cuisines | The Embassy Catering',
  description:
    '6,000+ dishes across 50+ global and regional cuisines. Live culinary counters including Sushi, Dim Sum, Teppanyaki, Tandoor Grills, and more. Explore the Embassy Catering menu.',
  alternates: {
    canonical: 'https://embassy-catering.netlify.app/menu',
  },
};

// Menu page schema for SEO & AEO
const menuSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://embassy-catering.netlify.app/menu#service',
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
        { '@type': 'ListItem', position: 2, name: 'Menu', item: 'https://embassy-catering.netlify.app/menu' },
      ],
    },
  ],
};

const CUISINE_CATEGORIES = [
  {
    region: 'Indian Cuisine',
    cuisines: [
      { name: 'North Indian', img: '/assets/cuisine-north-indian.png' },
      { name: 'Mughlai & Frontier Cuisine', img: '/assets/cuisine-mughlai.png' },
      { name: 'Punjabi Classics', img: '/assets/cuisine-north-indian.png' },
      { name: 'Awadhi Cuisine', img: '/assets/cuisine-mughlai.png' },
      { name: 'Kashmiri Wazwan', img: '/assets/cuisine-north-indian.png' },
      { name: 'Delhi Heritage Cuisine', img: '/assets/cuisine-mughlai.png' },
      { name: 'South Indian', img: '/assets/cuisine-south-indian.png' },
      { name: 'Coastal Indian Specialities', img: '/assets/cuisine-south-indian.png' },
      { name: 'Gujarati & Rajasthani Fare', img: '/assets/cuisine-north-indian.png' },
      { name: 'Bengali Cuisine', img: '/assets/cuisine-south-indian.png' },
      { name: 'Goan Cuisine', img: '/assets/cuisine-south-indian.png' },
    ],
  },
  {
    region: 'Continental & European',
    cuisines: [
      { name: 'Continental European', img: '/assets/cuisine-mediterranean.png' },
      { name: 'Italian', img: '/assets/cuisine-italian.png' },
      { name: 'French-inspired Menus', img: '/assets/cuisine-italian.png' },
      { name: 'Mediterranean', img: '/assets/cuisine-mediterranean.png' },
      { name: 'Spanish Tapas & Small Plates', img: '/assets/cuisine-mediterranean.png' },
      { name: 'Modern European', img: '/assets/cuisine-italian.png' },
    ],
  },
  {
    region: 'Pan-Asian',
    cuisines: [
      { name: 'Chinese', img: '/assets/cuisine-japanese.png' },
      { name: 'Japanese', img: '/assets/cuisine-japanese.png' },
      { name: 'Thai', img: '/assets/cuisine-japanese.png' },
      { name: 'Korean', img: '/assets/cuisine-japanese.png' },
      { name: 'Vietnamese', img: '/assets/cuisine-japanese.png' },
      { name: 'Singaporean & Malaysian', img: '/assets/cuisine-japanese.png' },
    ],
  },
  {
    region: 'Middle Eastern',
    cuisines: [
      { name: 'Lebanese', img: '/assets/cuisine-mediterranean.png' },
      { name: 'Turkish & Middle Eastern', img: '/assets/cuisine-mediterranean.png' },
    ],
  },
  {
    region: 'Americas',
    cuisines: [
      { name: 'Mexican', img: '/assets/cuisine-north-indian.png' },
      { name: 'Tex-Mex', img: '/assets/cuisine-north-indian.png' },
      { name: 'American Grill & Barbecue', img: '/assets/cuisine-mughlai.png' },
    ],
  },
  {
    region: 'Specialty & Dietary',
    cuisines: [
      { name: 'Global Fusion Cuisine', img: '/assets/cuisine-mediterranean.png' },
      { name: 'Artisanal Bakery & Desserts', img: '/assets/cuisine-italian.png' },
      { name: 'Canapés & Hors d\'oeuvres', img: '/assets/cuisine-mediterranean.png' },
      { name: 'Wellness-focused & Custom Dietary Menus', img: '/assets/cuisine-south-indian.png' },
      { name: 'Jain, Satvik & Fasting Menus', img: '/assets/cuisine-north-indian.png' },
      { name: 'Vegan & Plant-based Menus', img: '/assets/cuisine-south-indian.png' },
    ],
  },
];

const getCounterIcon = (name: string) => {
  const props = { stroke: 'var(--color-gold)', strokeWidth: 1.5, fill: 'none', width: '36', height: '36', viewBox: '0 0 24 24' };
  switch (name) {
    case 'Sushi Counter':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="7" rx="8" ry="4" />
          <path d="M4 7v10c0 2.2 3.6 4 8 4s8-1.8 8-4V7" />
          <path d="M12 11c4.4 0 8-1.8 8-4M4 11v6c0 2.2 3.6 4 8 4s8-1.8 8-4v-6" />
        </svg>
      );
    case 'Dim Sum Station':
      return (
        <svg {...props}>
          <path d="M12 3a9 9 0 0 0-9 9h18a9 9 0 0 0-9-9z" />
          <path d="M3 12v3a6 6 0 0 0 18 0v-3" />
        </svg>
      );
    case 'Teppanyaki Grill':
      return (
        <svg {...props}>
          <path d="M2 12h20M6 12v6a6 6 0 0 0 12 0v-6" />
          <path d="M12 4v4M8 5v2M16 5v2" />
        </svg>
      );
    case 'Live Pasta Station':
      return (
        <svg {...props}>
          <path d="M12 2a10 10 0 0 0-10 10h20a10 10 0 0 0-10-10zM2 12v2a8 8 0 0 0 16 0v-2M6 12a6 6 0 0 0 12 0" />
        </svg>
      );
    case 'Modern Chaat Counter':
      return (
        <svg {...props}>
          <path d="M12 3a7 7 0 0 0-7 7v8a4 4 0 0 0 8 0v-8a7 7 0 0 0-1-7z" />
          <circle cx="12" cy="14" r="3" />
        </svg>
      );
    case 'Tandoor Grills':
      return (
        <svg {...props}>
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 17c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z" />
          <line x1="12" y1="7" x2="12" y2="12" />
        </svg>
      );
    case 'Dal Meat Counters':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    case 'Raan Station':
      return (
        <svg {...props}>
          <path d="M12 2C8 2 4 6 4 12s4.5 8 8 8c2.5 0 4-1 5.5-2.5S20 14 20 12c0-5.5-4.5-10-8-10z" />
          <path d="M16 8l-4 4" />
        </svg>
      );
    case 'Regional Indian Kitchens':
      return (
        <svg {...props}>
          <path d="M12 2L2 12h3v8h14v-8h3L12 2z" />
          <path d="M9 20v-6h6v6" />
        </svg>
      );
    case 'Bespoke Speciality Counters':
    default:
      return (
        <svg {...props}>
          <polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" />
        </svg>
      );
  }
};

const LIVE_COUNTERS = [
  { name: 'Sushi Counter' },
  { name: 'Dim Sum Station' },
  { name: 'Teppanyaki Grill' },
  { name: 'Live Pasta Station' },
  { name: 'Modern Chaat Counter' },
  { name: 'Tandoor Grills' },
  { name: 'Dal Meat Counters' },
  { name: 'Raan Station' },
  { name: 'Regional Indian Kitchens' },
  { name: 'Bespoke Speciality Counters' },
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
        <section className="menu-hero-section responsive-section" style={{
          minHeight: '80svh', display: 'flex', alignItems: 'center', justifyContent: 'center',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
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
              <ButtonPrimary href="#menu-download">
                Request Full Menu
              </ButtonPrimary>
              <ButtonSecondary href="#cuisines">
                Explore Cuisines
              </ButtonSecondary>
            </div>
          </div>
        </section>

        {/* ── CULINARY PHILOSOPHY ── */}
        <section className="responsive-section" style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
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
            <div className="form-container-card" style={{
              background: '#FFFDF9',
              padding: 'var(--space-3xl)',
              borderRadius: '0px',
              border: 'var(--border-luxury-gold)',
              position: 'relative',
            }}>
              {/* Inset luxury frame border line */}
              <div style={{
                position: 'absolute',
                inset: '4px',
                border: '1px solid rgba(201, 168, 76, 0.18)',
                pointerEvents: 'none',
              }} />
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 2.2vw, 28px)', fontStyle: 'italic', color: 'var(--color-text-dark)', lineHeight: 1.6, marginBottom: 'var(--space-xl)' }}>
                  &ldquo;They had a great variety of dishes in different cuisines. Everyone loved the food. One can fall short of words to express the taste.&rdquo;
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', letterSpacing: '0.08em', color: 'rgba(26,26,26,0.5)' }}>
                  Vikram T. · Multi-Function Event · WeddingWire
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── LIVE CULINARY COUNTERS ── */}
        <section className="responsive-section" style={{ background: 'linear-gradient(135deg, #B11226, #8B0000)', padding: 'var(--space-5xl) var(--space-xl)' }}>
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
                <div key={counter.name} className="live-card" style={{
                  padding: 'var(--space-xl)',
                  background: 'rgba(26, 8, 9, 0.45)',
                  border: '1px solid rgba(201, 168, 76, 0.35)',
                  borderRadius: '0px',
                  textAlign: 'center',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: '120px'
                }}>
                  {/* Decorative Frame */}
                  <div style={{
                    position: 'absolute',
                    inset: '4px',
                    border: '1px solid rgba(201, 168, 76, 0.15)',
                    pointerEvents: 'none'
                  }} />
                  
                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ marginBottom: 'var(--space-md)', display: 'flex', justifyContent: 'center' }}>
                      {getCounterIcon(counter.name)}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.4, letterSpacing: '0.04em' }}>
                      {counter.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CUISINE CATALOGUE ── */}
        <section id="cuisines" className="responsive-section" style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {/* Section Header */}
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-5xl)' }}>
              <ScriptEyebrow text="Our Cuisines" color="var(--color-primary)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 4vw, 54px)', fontWeight: 300, color: 'var(--color-text-dark)', letterSpacing: '-0.01em', marginTop: 'var(--space-md)' }}>
                50+ Cuisines. <em style={{ fontStyle: 'italic', fontWeight: 400 }}>6,000+</em> Dishes.
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(26,26,26,0.5)', marginTop: 'var(--space-md)', letterSpacing: '0.04em' }}>
                A living compendium of flavour — curated across continents, refined over seven decades.
              </p>
            </div>

            {CUISINE_CATEGORIES.map((cat) => (
              <div key={cat.region} style={{ marginBottom: 'var(--space-5xl)' }}>
                {/* Gold Region Divider */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xl)', marginBottom: 'var(--space-2xl)' }}>
                  <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, rgba(201,168,76,0.6), rgba(201,168,76,0.1))' }} />
                  <h3 style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '0.26em',
                    textTransform: 'uppercase',
                    color: 'rgba(201,168,76,0.85)',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}>
                    {cat.region}
                  </h3>
                  <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, rgba(201,168,76,0.6), rgba(201,168,76,0.1))' }} />
                </div>

                {/* Cuisine Cards Grid */}
                <div className="cuisine-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(201,168,76,0.15)' }}>
                  {cat.cuisines.map((cuisine) => (
                    <div key={cuisine.name} className="cuisine-card" style={{
                      background: '#1A1A1A',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0',
                      overflow: 'hidden',
                      position: 'relative',
                      minHeight: '80px',
                    }}>
                      {/* Photo Thumbnail */}
                      <div style={{
                        width: '80px',
                        minWidth: '80px',
                        height: '80px',
                        position: 'relative',
                        overflow: 'hidden',
                        flexShrink: 0,
                      }}>
                        <img
                          src={cuisine.img}
                          alt={cuisine.name}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                            filter: 'brightness(0.72) saturate(1.1)',
                          }}
                        />
                        {/* Gradient overlay from photo into card */}
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(to right, transparent 50%, #1A1A1A 100%)',
                          pointerEvents: 'none',
                        }} />
                      </div>

                      {/* Cuisine Name */}
                      <div style={{ padding: '0 var(--space-lg)', flex: 1 }}>
                        <h4 style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#FFFFFF',
                          lineHeight: 1.4,
                          letterSpacing: '0.03em',
                        }}>
                          {cuisine.name}
                        </h4>
                      </div>

                      {/* Gold right accent line on hover — via CSS class */}
                      <div className="cuisine-accent" style={{
                        position: 'absolute',
                        right: 0,
                        top: 0,
                        bottom: 0,
                        width: '2px',
                        background: 'rgba(201,168,76,0)',
                        transition: 'background 0.3s ease',
                      }} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── MENU DOWNLOAD LEAD MAGNET ── */}
        <section id="menu-download" className="responsive-section" style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
            <ScriptEyebrow text="The Menu Compendium" color="var(--color-primary)" />
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 600, color: 'var(--color-primary)', lineHeight: 1.1, margin: 'var(--space-lg) 0 var(--space-md)' }}>
              Receive the Full Menu.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.6)', lineHeight: 1.75, marginBottom: 'var(--space-3xl)' }}>
              6,000+ dishes across 50+ cuisine categories. The complete Embassy menu compendium, sent directly to your inbox.
            </p>
            <MenuDownloadCapture />
          </div>
        </section>

        {/* ── TASTING CTA ── */}
        <section className="responsive-section" style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)', textAlign: 'center' }}>
          <div style={{ maxWidth: '640px', margin: '0 auto' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.22em', color: 'rgba(26,26,26,0.45)', textTransform: 'uppercase', marginBottom: 'var(--space-lg)' }}>Before You Commit</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: 'var(--space-lg)' }}>
              Experience the menu first.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.6)', lineHeight: 1.75, marginBottom: 'var(--space-3xl)' }}>
              Embassy offers private tasting sessions for prospective clients, by appointment.<br />
              Tuesday to Saturday · 10 AM – 4 PM.
            </p>
            <div style={{ display: 'inline-flex', justifyContent: 'center' }}>
              <ButtonPrimary href="/contact?type=tasting">
                Request a Tasting Session
              </ButtonPrimary>
            </div>
          </div>
        </section>

      </main>

      <Moment07Departure />

      <style dangerouslySetInnerHTML={{ __html: `
        .menu-hero-section {
          background-image: linear-gradient(rgba(26, 8, 9, 0.76) 0%, rgba(26, 8, 9, 0.7) 100%), url('https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=70&w=800');
        }
        @media (min-width: 768px) {
          .menu-hero-section {
            background-image: linear-gradient(rgba(26, 8, 9, 0.76) 0%, rgba(26, 8, 9, 0.7) 100%), url('https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1920');
          }
        }
        .cuisine-card { transition: all 0.32s cubic-bezier(0.25,0.46,0.45,0.94); }
        .cuisine-card:hover { background: #221010 !important; transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.35), 0 0 0 1px rgba(201,168,76,0.55) !important; }
        .cuisine-card:hover .cuisine-accent { background: rgba(201,168,76,0.85) !important; }
        .cuisine-card:hover img { filter: brightness(0.9) saturate(1.25) !important; }
        .live-card { transition: all 0.38s var(--ease-embassy) !important; }
        .live-card:hover { background: rgba(139,0,0,0.25) !important; border-color: var(--color-gold) !important; transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35) !important; }
        
        @media (max-width: 1100px) {
          .live-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .cuisine-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 900px) { 
          .cuisine-grid { grid-template-columns: repeat(2, 1fr) !important; } 
          .live-grid { grid-template-columns: repeat(2, 1fr) !important; } 
          .philosophy-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) { 
          #menu-hero-content { padding: 0 var(--space-lg) !important; }
          .cuisine-grid { grid-template-columns: repeat(2, 1fr) !important; } 
          .live-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .live-card { padding: var(--space-md) !important; min-height: 100px !important; }
          .live-card h3 { font-size: 11px !important; }
          .cuisine-card { min-height: 70px !important; }
          .cuisine-card img { width: 60px !important; height: 60px !important; }
          .cuisine-card div[style*="width"] { width: 60px !important; min-width: 60px !important; height: 60px !important; }
        }
      ` }} />
    </>
  );
}