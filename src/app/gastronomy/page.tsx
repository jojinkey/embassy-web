// EMBASSY CATERING — src/app/gastronomy/page.tsx — Optimized 2026-06-13
import type { Metadata } from 'next';
import NavBar from '@/components/primitives/NavBar';
import Moment07Departure from '@/components/Homepage/Moment07departure';
import WhatsappButton from '@/components/ui/WhatsappButton';
import ScriptEyebrow from '@/components/primitives/ScriptEyebrow';
import MenuDownloadCapture from '@/components/lead/MenuDownloadCapture';

export const metadata: Metadata = {
  title: 'Our Gastronomy — Multi-Cuisine Menu',
  description:
    '300+ dishes across 12 cuisine categories. North Indian, South Indian, Continental, Italian, Chinese, Japanese, live counter stations and more. Request the Embassy menu compendium.',
};

const CUISINE_CATEGORIES = [
  {
    region: 'Indian',
    color: '#8B0000',
    cuisines: [
      { name: 'North Indian', desc: 'Dal Makhani, Butter Chicken, Dum Biryani, Rogan Josh, and the full Punjabi canon', icon: '🍛' },
      { name: 'South Indian', desc: 'Idli, Dosa, Chettinad curries, Pongal, Kerala fish preparations', icon: '🥥' },
      { name: 'Bengali Specialties', desc: 'Maacher Jhol, Kosha Mangsho, Mishti Doi, Sandesh — our most requested regional cuisine', icon: '🐟' },
      { name: 'Mughlai / Awadhi', desc: 'Lucknowi Biryani, Galouti Kebab, Nihari, Shahi Paneer', icon: '👑' },
      { name: 'Rajasthani', desc: 'Dal Baati Churma, Laal Maas, Ker Sangri', icon: '🌵' },
    ],
  },
  {
    region: 'Continental & European',
    color: '#1A1A1A',
    cuisines: [
      { name: 'Italian', desc: 'Wood-fired pizzas, handmade pasta, risottos, antipasti', icon: '🍝' },
      { name: 'Continental', desc: 'French-influenced sauces, gratins, medallions, classic European preparations', icon: '🥗' },
      { name: 'Mediterranean', desc: 'Mezze spreads, grilled proteins, hummus stations, falafel', icon: '🫒' },
    ],
  },
  {
    region: 'Asian',
    color: '#2A2A1A',
    cuisines: [
      { name: 'Chinese', desc: 'Dim sum, Sichuan preparations, Cantonese claypots, Peking duck', icon: '🥟' },
      { name: 'Japanese', desc: 'Sushi bar (nigiri, maki, sashimi), ramen, tempura', icon: '🍱' },
      { name: 'Thai', desc: 'Green and red curries, Pad Thai, Som Tam, satay', icon: '🥜' },
    ],
  },
];

const LIVE_COUNTERS = [
  { name: 'Dimsum Counter', desc: 'Har Gow, Siu Mai, Crystal dumplings, assorted dim sum made to order', icon: '🥟' },
  { name: 'Sushi Bar', desc: 'Nigiri, maki, uramaki — vegetarian and non-vegetarian options', icon: '🍣' },
  { name: 'Pizza Station', desc: 'Wood-fired bases with artisan toppings, made fresh throughout service', icon: '🍕' },
  { name: 'Taco Station', desc: 'Soft and hard shell tacos with Mexican and fusion fillings', icon: '🌮' },
  { name: 'Live Chaat Counter', desc: 'Papdi chaat, bhel, pani puri, sev puri — made to order', icon: '🫙' },
  { name: 'Dosa & Idli Station', desc: 'Crispy dosas, soft idlis, sambhar and chutneys live', icon: '🥞' },
];

export default function GastronomyPage() {
  return (
    <>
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
          <div id="gastronomy-hero-content" style={{ maxWidth: '800px', textAlign: 'center', position: 'relative', zIndex: 2 }}>
            <ScriptEyebrow text="Gastronomy" color="rgba(201,168,76,0.9)" />
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 6.5vw, 88px)', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.05, margin: 'var(--space-lg) 0 var(--space-xl)' }}>
              A Kitchen<br />Without Borders.
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'rgba(255,255,255,0.62)', lineHeight: 1.8, maxWidth: '520px', margin: '0 auto var(--space-3xl)' }}>
              From 1948 to today — every cuisine mastered, every palate considered. 300+ dishes across 12 cuisine categories, built to brief for each event.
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

        {/* ── PHILOSOPHY ── */}
        <section style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div className="philosophy-grid" style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5xl)', alignItems: 'center' }}>
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.22em', color: 'rgba(26,26,26,0.45)', textTransform: 'uppercase', marginBottom: 'var(--space-lg)' }}>Our Philosophy</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 44px)', fontWeight: 600, color: 'var(--color-text-dark)', lineHeight: 1.2, marginBottom: 'var(--space-xl)' }}>
                Specialist chefs for every cuisine. Not one team for all.
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.62)', lineHeight: 1.85, marginBottom: 'var(--space-lg)' }}>
                Most caterers offer a wide menu but a narrow kitchen. Embassy maintains specialist culinary teams for each cuisine family — the same chef who perfects a Bengali Maacher Jhol is not plating the sushi.
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.62)', lineHeight: 1.85 }}>
                This is why our Bengali specialties, our Mughlai preparations, and our Japanese live counter all taste as they should — like they were made in a dedicated kitchen, for that cuisine alone.
              </p>
            </div>
            <div style={{ background: '#FAF7F2', padding: 'var(--space-3xl)', borderRadius: '4px', borderLeft: '4px solid var(--color-primary)' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 2.2vw, 28px)', fontStyle: 'italic', color: 'var(--color-text-dark)', lineHeight: 1.6, marginBottom: 'var(--space-xl)' }}>
                "They had a great variety of dishes in different cuisines. Everyone loved the food. One can fall short of words to express the taste."
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', letterSpacing: '0.08em', color: 'rgba(26,26,26,0.5)' }}>
                Vikram T. · Multi-Function Event · WeddingWire
              </p>
            </div>
          </div>
        </section>

        {/* ── CUISINE CATALOGUE ── */}
        <section id="cuisines" style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-5xl)' }}>
              <ScriptEyebrow text="The Catalogue" color="var(--color-primary)" />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                Every cuisine. Every palate.
              </h2>
            </div>

            {CUISINE_CATEGORIES.map((cat) => (
              <div key={cat.region} style={{ marginBottom: 'var(--space-5xl)' }}>
                <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(26,26,26,0.45)', marginBottom: 'var(--space-xl)', paddingBottom: 'var(--space-md)', borderBottom: '1px solid rgba(26,26,26,0.1)' }}>
                  {cat.region}
                </h3>
                <div className="cuisine-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)' }}>
                  {cat.cuisines.map((cuisine) => (
                    <div key={cuisine.name} style={{ background: '#FFFFFF', padding: 'var(--space-xl)', borderRadius: '2px', border: '1px solid rgba(26,26,26,0.08)' }}>
                      <div style={{ fontSize: '24px', marginBottom: 'var(--space-sm)' }}>{cuisine.icon}</div>
                      <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: '6px' }}>{cuisine.name}</h4>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(26,26,26,0.55)', lineHeight: 1.65 }}>{cuisine.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── LIVE COUNTERS ── */}
        <section style={{ background: 'linear-gradient(135deg, #B11226, #8B0000)', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-4xl)' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginBottom: 'var(--space-md)' }}>Live Stations</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 600, color: '#FFFFFF' }}>
                The live counter experience.
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(255,255,255,0.6)', maxWidth: '500px', margin: 'var(--space-md) auto 0', lineHeight: 1.75 }}>
                Live counter stations transform catering into theatre. Food made to order, in front of your guests — always hot, always fresh.
              </p>
            </div>
            <div className="live-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)' }}>
              {LIVE_COUNTERS.map((counter) => (
                <div key={counter.name} style={{ padding: 'var(--space-xl)', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '4px' }}>
                  <div style={{ fontSize: '28px', marginBottom: 'var(--space-sm)' }}>{counter.icon}</div>
                  <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600, color: '#FFFFFF', marginBottom: '6px' }}>{counter.name}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.65 }}>{counter.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MENU DOWNLOAD LEAD MAGNET ── */}
        <section id="menu-download" style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
            <ScriptEyebrow text="The Menu Compendium" color="var(--color-primary)" />
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 600, color: 'var(--color-primary)', lineHeight: 1.1, margin: 'var(--space-lg) 0 var(--space-md)' }}>
              Receive the Full Menu.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.6)', lineHeight: 1.75, marginBottom: 'var(--space-3xl)' }}>
              300+ dishes across 12 cuisine categories. The complete Embassy menu compendium for 2025–26, sent directly to your inbox.
            </p>
            <div style={{ background: '#FFFFFF', padding: 'var(--space-3xl)', borderRadius: '4px', border: '1px solid rgba(26,26,26,0.08)' }}>
              <MenuDownloadCapture />
            </div>
          </div>
        </section>

        {/* ── TASTING CTA ── */}
        <section style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)', textAlign: 'center' }}>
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
        @media (max-width: 900px) { 
          .cuisine-grid { grid-template-columns: 1fr 1fr; } 
          .live-grid { grid-template-columns: 1fr 1fr; } 
        }
        @media (max-width: 600px) { 
          #gastronomy-hero-content { padding: 0 var(--space-lg) !important; }
          .cuisine-grid { grid-template-columns: 1fr !important; } 
          .live-grid { grid-template-columns: 1fr !important; }
          .philosophy-grid { grid-template-columns: 1fr !important; }
        }
      ` }} />
    </>
  );
}