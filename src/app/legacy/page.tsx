// EMBASSY CATERING — src/app/legacy/page.tsx
import type { Metadata } from 'next';
import NavBar from '@/components/primitives/NavBar';
import Moment07Departure from '@/components/Homepage/Moment07departure';
import WhatsappButton from '@/components/ui/WhatsappButton';
import ScriptEyebrow from '@/components/primitives/ScriptEyebrow';

export const metadata: Metadata = {
  title: 'Our Legacy | The Embassy Catering Since 1948',
  description:
    "Discover the history of Delhi's original luxury caterer. Serving state banquets, royal weddings, and Fortune 500 events with an uncompromising standard for over 75 years.",
};

const TIMELINE = [
  { year: '1948', title: 'The Foundation', text: 'Established in the wake of a new nation, Embassy began with a singular focus: uncompromising culinary excellence. It quickly became the venue of choice for the capital’s elite.' },
  { year: '1972', title: 'The Catering Arm', text: 'Responding to requests from our most loyal patrons to bring the Embassy experience to their private estates, our outdoor catering division was formalized.' },
  { year: '1995', title: 'Scaling Excellence', text: 'Pioneered the infrastructure to cater to 5,000+ guests simultaneously without a drop in temperature or taste—a benchmark that remains unmatched today.' },
  { year: '2026', title: 'A Global Standard', text: 'Operating internationally, including diplomatic events in the Netherlands, while remaining firmly rooted in our Delhi NCR heritage.' },
];

export default function LegacyPage() {
  return (
    <>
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
            <ScriptEyebrow text="Established 1948" color="rgba(201,168,76,0.9)" />
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 7vw, 96px)', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.05, margin: 'var(--space-lg) 0 var(--space-xl)' }}>
              75 Years of<br />Uncompromising Standards.
            </h1>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'rgba(255,255,255,0.68)', lineHeight: 1.8, maxWidth: '520px', margin: '0 auto' }}>
              We do not follow trends. We set the benchmark. Discover the history of Delhi NCR's most storied catering house.
            </p>
          </div>
        </section>

        {/* ── THE STORY / TIMELINE ── */}
        <section style={{ background: '#FFFFFF', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-5xl)' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                A Lineage of Celebrations.
              </h2>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4xl)' }}>
              {TIMELINE.map((item, index) => (
                <div key={item.year} className="timeline-row" style={{ display: 'flex', gap: 'var(--space-3xl)', alignItems: 'flex-start' }}>
                  <div style={{ flexShrink: 0, width: '120px' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '42px', fontWeight: 600, color: 'var(--color-primary)', lineHeight: 1 }}>
                      {item.year}
                    </span>
                  </div>
                  <div style={{ flexGrow: 1, paddingBottom: 'var(--space-3xl)', borderBottom: index === TIMELINE.length - 1 ? 'none' : '1px solid rgba(26,26,26,0.08)' }}>
                    <h3 style={{ fontFamily: 'var(--font-body)', fontSize: '18px', fontWeight: 600, letterSpacing: '0.05em', color: 'var(--color-text-dark)', marginBottom: 'var(--space-sm)' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(26,26,26,0.65)', lineHeight: 1.8 }}>
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── STATS / AUTHORITY ── */}
        <section style={{ background: 'linear-gradient(135deg, #B11226, #8B0000)', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div className="stats-grid">
              {[
                { number: '75+', label: 'Years of Heritage' },
                { number: '10M+', label: 'Guests Served' },
                { number: '300+', label: 'Mastered Dishes' },
                { number: '1', label: 'Uncompromising Standard' },
              ].map((stat) => (
                <div key={stat.label} style={{ textAlign: 'center', padding: 'var(--space-2xl) 0' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 6vw, 72px)', fontWeight: 600, color: '#C9A84C', lineHeight: 1, marginBottom: 'var(--space-md)' }}>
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

        {/* ── PHILOSOPHY ── */}
        <section style={{ background: '#FAF7F2', padding: 'var(--space-5xl) var(--space-xl)' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
            <ScriptEyebrow text="Our Ethos" color="var(--color-primary)" />
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3.5vw, 48px)', fontWeight: 600, color: 'var(--color-text-dark)', marginBottom: 'var(--space-xl)' }}>
              The food must be hot. The service must be invisible. The memory must be perfect.
            </h2>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'rgba(26,26,26,0.65)', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto var(--space-3xl)' }}>
              In an industry that frequently relies on outsourced staff and centralized kitchens, Embassy maintains complete control over every variable. From the chefs who have been with us for decades to our custom-built service equipment — we leave nothing to chance.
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
        @media (max-width: 900px) { 
          .stats-grid { grid-template-columns: repeat(2, 1fr); gap: var(--space-3xl) var(--space-xl); }
          .timeline-row { flexDirection: column; gap: var(--space-md) !important; }
        }
        @media (max-width: 600px) { .stats-grid { grid-template-columns: 1fr; } }
      ` }} />
    </>
  );
}