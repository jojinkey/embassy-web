// EMBASSY CATERING — src/components/lead/EnquiryForm.tsx — Optimized June 15, 2026
'use client';

import React, { useState } from 'react';

export interface EnquiryFormProps {
  defaultTab?: 'wedding' | 'corporate' | 'tasting';
}

export default function EnquiryForm({ defaultTab = 'wedding' }: EnquiryFormProps) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    console.log('Form Submitted:', Object.fromEntries(formData));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ padding: 'var(--space-4xl) var(--space-xl)', textAlign: 'center', background: '#FAF7F2', borderRadius: '2px' }}>
        <div style={{ fontSize: '48px', color: '#C9A84C', marginBottom: 'var(--space-md)' }}>✓</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', color: 'var(--color-text-dark)', marginBottom: 'var(--space-sm)' }}>
          Your enquiry has been received.
        </h3>
        <p style={{ color: 'rgba(26,26,26,0.62)', fontSize: '14px', fontFamily: 'var(--font-body)' }}>
          Our team will be in touch within 4 business hours.<br />Monday – Saturday, 9 AM – 8 PM.
        </p>
      </div>
    );
  }

  const tabs = [
    { id: 'wedding', label: 'Wedding' },
    { id: 'corporate', label: 'Corporate / Event' },
    { id: 'tasting', label: 'Tasting Session' },
  ] as const;

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '11px',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'rgba(26,26,26,0.55)',
    marginBottom: '6px',
    fontFamily: 'var(--font-body)',
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    border: '1px solid rgba(201, 168, 76, 0.35)',
    borderRadius: '0px',
    padding: '12px 14px',
    fontSize: '16px', // Min 16px to prevent iOS auto-zoom
    fontFamily: 'var(--font-body)',
    color: 'var(--color-text-dark)',
    backgroundColor: '#FFFFFF',
    outline: 'none',
    minHeight: '48px', // Ensuring touch target minimum
    transition: 'all 0.3s ease',
  };

  const buttonStyle: React.CSSProperties = {
    width: '100%',
    padding: '18px 40px',
    fontSize: '11px',
    letterSpacing: '0.16em',
    fontWeight: 600,
    textTransform: 'uppercase',
    color: '#FFFFFF',
    background: 'linear-gradient(135deg, #8B0000, #B11226)',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    borderRadius: '0px',
    cursor: 'pointer',
    marginTop: 'var(--space-xl)',
    fontFamily: 'var(--font-body)',
    minHeight: '48px', // Ensuring touch target minimum
    transition: 'all 0.3s ease',
  };

  return (
    <div style={{ background: '#FFFDF9', padding: 'var(--space-2xl)', borderRadius: '0px', border: 'var(--border-double-gold)' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .enquiry-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); margin-bottom: var(--space-lg); }
        .enquiry-full { grid-column: 1 / -1; }
        .enquiry-input:focus { border-color: var(--color-gold) !important; box-shadow: 0 0 8px rgba(201, 168, 76, 0.25); }
        
        @media (max-width: 480px) { 
          .enquiry-grid { grid-template-columns: 1fr !important; } 
          .form-tabs { font-size: 10px !important; gap: var(--space-sm) !important; }
        }
      `}} />

      {/* Tabs Switcher Grid Axis */}
      <div className="form-tabs" style={{ display: 'flex', gap: 'var(--space-lg)', borderBottom: '1px solid rgba(201, 168, 76, 0.22)', marginBottom: 'var(--space-2xl)', overflowX: 'auto' }}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: isActive ? '2px solid var(--color-gold)' : '2px solid transparent',
                color: isActive ? 'var(--color-gold)' : 'rgba(26,26,26,0.45)',
                padding: '0 0 var(--space-sm) 0',
                fontSize: '13px',
                fontWeight: isActive ? 600 : 400,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                whiteSpace: 'nowrap',
                borderRadius: '0px',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit}>
        <input type="hidden" name="enquiry_type" value={activeTab} />

        {/* ── WEDDING TAB ENTRY FIELDS ── */}
        {activeTab === 'wedding' && (
          <div className="enquiry-grid">
            <div>
              <label htmlFor="w-name" style={labelStyle}>Full Name</label>
              <input type="text" id="w-name" name="name" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="w-mobile" style={labelStyle}>Mobile Number</label>
              <input type="tel" id="w-mobile" name="mobile" required style={inputStyle} className="enquiry-input" />
            </div>
            <div className="enquiry-full">
              <label htmlFor="w-email" style={labelStyle}>Email Address</label>
              <input type="email" id="w-email" name="email" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="w-date" style={labelStyle}>Event Date</label>
              <input type="date" id="w-date" name="date" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="w-guests" style={labelStyle}>Approximate Guest Count</label>
              <select id="w-guests" name="guests" style={inputStyle} className="enquiry-input">
                <option value="Under 200">Under 200</option>
                <option value="200–500">200–500</option>
                <option value="500–1000">500–1000</option>
                <option value="1000–2000">1000–2000</option>
                <option value="2000+">2000+</option>
              </select>
            </div>
            <div className="enquiry-full">
              <label htmlFor="w-venue" style={labelStyle}>Event Venue</label>
              <input type="text" id="w-venue" name="venue" placeholder="Venue name or area" style={inputStyle} className="enquiry-input" />
            </div>
            <div className="enquiry-full">
              <label htmlFor="w-cuisine" style={labelStyle}>Cuisine Preferences</label>
              <textarea id="w-cuisine" name="cuisine" rows={3} placeholder="E.g. North Indian, Bengali, Live Sushi Counter..." style={{...inputStyle, resize: 'vertical'}} className="enquiry-input" />
            </div>
            <div className="enquiry-full">
              <label htmlFor="w-source" style={labelStyle}>How did you hear about us?</label>
              <select id="w-source" name="source" style={inputStyle} className="enquiry-input">
                <option value="Google">Google</option>
                <option value="WeddingWire">WeddingWire</option>
                <option value="WedMeGood">WedMeGood</option>
                <option value="JustDial">JustDial</option>
                <option value="Word of mouth">Word of mouth</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        )}

        {/* ── FIXED: CORPORATE TAB ENTRY FIELDS ── */}
        {activeTab === 'corporate' && (
          <div className="enquiry-grid">
            <div>
              <label htmlFor="c-company" style={labelStyle}>Company / Institution Name</label>
              <input type="text" id="c-company" name="company_name" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="c-contact" style={labelStyle}>Contact Person Name</label>
              <input type="text" id="c-contact" name="name" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="c-mobile" style={labelStyle}>Mobile Number</label>
              <input type="tel" id="c-mobile" name="mobile" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="c-email" style={labelStyle}>Official Email Address</label>
              <input type="email" id="c-email" name="email" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="c-date" style={labelStyle}>Event Date</label>
              <input type="date" id="c-date" name="date" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="c-format" style={labelStyle}>Type of Event</label>
              <select id="c-format" name="event_format" style={inputStyle} className="enquiry-input">
                <option value="Corporate Lunch/Dinner">Corporate Lunch / Dinner</option>
                <option value="Conference/Seminar">Conference / Seminar</option>
                <option value="Diplomatic Reception">Diplomatic Reception</option>
                <option value="Gala/Award Ceremony">Award Ceremony / Gala</option>
                <option value="Cocktail Networking">Cocktail Networking Service</option>
                <option value="Social Milestone">Private Social Celebration</option>
              </select>
            </div>
            <div>
              <label htmlFor="c-guests" style={labelStyle}>Estimated Attendance</label>
              <select id="c-guests" name="guests" style={inputStyle} className="enquiry-input">
                <option value="50–100">50 – 100 guests</option>
                <option value="100–300">100 – 300 guests</option>
                <option value="300–500">300 – 500 guests</option>
                <option value="500–1000">500 – 1,000 guests</option>
                <option value="1000+">1,000+ guests (Large Scale Banquet)</option>
              </select>
            </div>
            <div>
              <label htmlFor="c-venue" style={labelStyle}>Event Venue/Location</label>
              <input type="text" id="c-venue" name="venue" placeholder="E.g. Embassy complex, corporate office, hotel" style={inputStyle} className="enquiry-input" />
            </div>
            <div className="enquiry-full">
              <label htmlFor="c-spec" style={labelStyle}>Special Instructions / Protocol Constraints</label>
              <textarea id="c-spec" name="special_notes" rows={3} placeholder="E.g. Expats menu requirements, specific dietary mandates, VIP security protocols..." style={{...inputStyle, resize: 'vertical'}} className="enquiry-input" />
            </div>
          </div>
        )}

        {/* ── FIXED: TASTING CONSULTATION ENTRY FIELDS ── */}
        {activeTab === 'tasting' && (
          <div className="enquiry-grid">
            <div>
              <label htmlFor="t-name" style={labelStyle}>Full Name</label>
              <input type="text" id="t-name" name="name" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="t-mobile" style={labelStyle}>Mobile Number</label>
              <input type="tel" id="t-mobile" name="mobile" required style={inputStyle} className="enquiry-input" />
            </div>
            <div className="enquiry-full">
              <label htmlFor="t-email" style={labelStyle}>Email Address</label>
              <input type="email" id="t-email" name="email" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="t-proposed-date" style={labelStyle}>Target Wedding/Event Date</label>
              <input type="date" id="t-proposed-date" name="event_date" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="t-guests" style={labelStyle}>Anticipated Event Guest Scale</label>
              <input type="number" id="t-guests" name="expected_guests" placeholder="E.g. 500" style={inputStyle} className="enquiry-input" />
            </div>
            <div className="enquiry-full">
              <label htmlFor="t-tasting-date" style={labelStyle}>Requested Tasting Date (Tue - Sat, 10 AM - 4 PM)</label>
              <input type="date" id="t-tasting-date" name="requested_tasting_date" required style={inputStyle} className="enquiry-input" />
            </div>
            <div className="enquiry-full">
              <label htmlFor="t-dishes" style={labelStyle}>Target Dishes or Cuisines to Sample</label>
              <textarea id="t-dishes" name="target_sampling_profile" rows={3} placeholder="List 4-5 signature items you are most eager to evaluate for your menu blueprint..." style={{...inputStyle, resize: 'vertical'}} className="enquiry-input" />
            </div>
          </div>
        )}
        
        <button type="submit" style={buttonStyle}>
          Submit Enquiry →
        </button>
      </form>
    </div>
  );
}