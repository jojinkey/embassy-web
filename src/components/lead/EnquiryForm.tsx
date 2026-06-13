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
      <div style={{ padding: 'var(--space-4xl) var(--space-xl)', textAlign: 'center', background: 'var(--color-bg-cream)', borderRadius: '2px' }}>
        <div style={{ fontSize: '48px', color: 'var(--color-gold)', marginBottom: 'var(--space-md)' }}>✓</div>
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
    border: '1px solid rgba(26,26,26,0.15)',
    borderRadius: '2px',
    padding: '12px 14px',
    fontSize: '14px',
    fontFamily: 'var(--font-body)',
    color: 'var(--color-text-dark)',
    backgroundColor: '#FFFFFF',
    outline: 'none',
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
    border: 'none',
    borderRadius: '2px',
    cursor: 'pointer',
    marginTop: 'var(--space-xl)',
    fontFamily: 'var(--font-body)',
  };

  return (
    <div style={{ background: '#FFFFFF', padding: 'var(--space-2xl)', borderRadius: '2px', border: '1px solid rgba(26,26,26,0.08)' }}>
      <style>{`
        .enquiry-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); margin-bottom: var(--space-lg); }
        .enquiry-full { grid-column: 1 / -1; }
        .enquiry-input:focus { border-color: var(--color-primary) !important; }
        @media (max-width: 600px) { .enquiry-grid { grid-template-columns: 1fr; } }
      `}</style>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 'var(--space-lg)', borderBottom: '1px solid rgba(26,26,26,0.08)', marginBottom: 'var(--space-2xl)', overflowX: 'auto' }}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: isActive ? '2px solid var(--color-primary)' : '2px solid transparent',
                color: isActive ? 'var(--color-primary)' : 'rgba(26,26,26,0.45)',
                padding: '0 0 var(--space-sm) 0',
                fontSize: '13px',
                fontWeight: isActive ? 600 : 400,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                whiteSpace: 'nowrap',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit}>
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

        {activeTab === 'corporate' && (
          <div className="enquiry-grid">
            <div>
              <label htmlFor="c-name" style={labelStyle}>Name</label>
              <input type="text" id="c-name" name="name" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="c-org" style={labelStyle}>Organisation Name</label>
              <input type="text" id="c-org" name="organization" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="c-mobile" style={labelStyle}>Mobile Number</label>
              <input type="tel" id="c-mobile" name="mobile" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="c-email" style={labelStyle}>Email Address</label>
              <input type="email" id="c-email" name="email" required style={inputStyle} className="enquiry-input" />
            </div>
            <div className="enquiry-full">
              <label htmlFor="c-type" style={labelStyle}>Event Type</label>
              <select id="c-type" name="eventType" style={inputStyle} className="enquiry-input">
                <option value="Corporate Lunch">Corporate Lunch</option>
                <option value="Corporate Dinner">Corporate Dinner</option>
                <option value="Conference">Conference</option>
                <option value="Product Launch">Product Launch</option>
                <option value="Award Ceremony">Award Ceremony</option>
                <option value="Cocktail Event">Cocktail Event</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="c-date" style={labelStyle}>Event Date</label>
              <input type="date" id="c-date" name="date" required style={inputStyle} className="enquiry-input" />
            </div>
            <div>
              <label htmlFor="c-guests" style={labelStyle}>Approximate Guest Count</label>
              <select id="c-guests" name="guests" style={inputStyle} className="enquiry-input">
                <option value="Under 100">Under 100</option>
                <option value="100–500">100–500</option>
                <option value="500–1000">500–1000</option>
                <option value="1000–3000">1000–3000</option>
                <option value="3000+">3000+</option>
              </select>
            </div>
            <div className="enquiry-full">
              <label htmlFor="c-reqs" style={labelStyle}>Additional Requirements</label>
              <textarea id="c-reqs" name="requirements" rows={3} style={{...inputStyle, resize: 'vertical'}} className="enquiry-input" />
            </div>
          </div>
        )}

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
              <label htmlFor="t-date" style={labelStyle}>Preferred Date</label>
              <input type="date" id="t-date" name="date" required style={inputStyle} className="enquiry-input" />
              <span style={{ fontSize: '10px', color: 'rgba(26,26,26,0.45)', marginTop: '4px', display: 'block' }}>Tuesday to Saturday only</span>
            </div>
            <div>
              <label htmlFor="t-time" style={labelStyle}>Preferred Time</label>
              <select id="t-time" name="time" style={inputStyle} className="enquiry-input">
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="1:00 PM">1:00 PM</option>
                <option value="2:00 PM">2:00 PM</option>
                <option value="3:00 PM">3:00 PM</option>
                <option value="4:00 PM">4:00 PM</option>
              </select>
            </div>
            <div className="enquiry-full">
              <label htmlFor="t-type" style={labelStyle}>Event Type You're Planning</label>
              <select id="t-type" name="eventType" style={inputStyle} className="enquiry-input">
                <option value="Wedding">Wedding</option>
                <option value="Corporate Event">Corporate Event</option>
                <option value="Social Celebration">Social Celebration</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="enquiry-full">
              <label htmlFor="t-guests" style={labelStyle}>Approximate Guest Count</label>
              <input type="text" id="t-guests" name="guests" placeholder="Approximate number" style={inputStyle} className="enquiry-input" />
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