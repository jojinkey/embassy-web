// EMBASSY CATERING — src/components/lead/MenuDownloadCapture.tsx — Optimized 2026-06-13
'use client';

import React, { useState } from 'react';

export default function MenuDownloadCapture() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    console.log('Menu Requested:', Object.fromEntries(formData));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ padding: 'var(--space-3xl) var(--space-xl)', textAlign: 'center', background: 'var(--color-bg-white)', borderRadius: '2px', border: '1px solid rgba(26,26,26,0.08)' }}>
        <div style={{ fontSize: '48px', color: 'var(--color-gold)', marginBottom: 'var(--space-md)' }}>✓</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', color: 'var(--color-text-dark)', marginBottom: 'var(--space-sm)' }}>
          The menu compendium is on its way.
        </h3>
        <p style={{ color: 'rgba(26,26,26,0.62)', fontSize: '14px', fontFamily: 'var(--font-body)' }}>
          Check your inbox — we've sent the full Embassy menu to your email address.
        </p>
      </div>
    );
  }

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
    fontSize: '16px', // iOS optimization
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
    <div className="menu-download-container" style={{ background: '#FFFDF9', borderRadius: '0px', border: 'var(--border-double-gold)' }}>
      <style>{`
        .menu-download-container { 
          padding: var(--space-2xl);
          width: 100%;
          max-width: 100%;
        }
        .menu-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); }
        .menu-form-full { grid-column: 1 / -1; }
        .menu-input:focus { border-color: var(--color-gold) !important; box-shadow: 0 0 8px rgba(201, 168, 76, 0.25); }
        
        @media (max-width: 768px) {
          .menu-form-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .menu-download-container { padding: var(--space-md) !important; }
        }
      `}</style>
      
      <form onSubmit={handleSubmit} className="menu-form-grid">
        <div>
          <label htmlFor="m-name" style={labelStyle}>Full Name</label>
          <input type="text" id="m-name" name="name" required style={inputStyle} className="menu-input" />
        </div>
        <div>
          <label htmlFor="m-mobile" style={labelStyle}>Mobile Number</label>
          <input type="tel" id="m-mobile" name="mobile" required style={inputStyle} className="menu-input" />
        </div>
        <div className="menu-form-full">
          <label htmlFor="m-email" style={labelStyle}>Email Address</label>
          <input type="email" id="m-email" name="email" required style={inputStyle} className="menu-input" />
        </div>
        <div className="menu-form-full">
          <label htmlFor="m-type" style={labelStyle}>Event Type</label>
          <select id="m-type" name="eventType" style={inputStyle} className="menu-input">
            <option value="Wedding">Wedding</option>
            <option value="Corporate Event">Corporate Event</option>
            <option value="Social Celebration">Social Celebration</option>
            <option value="Just Browsing">Just Browsing</option>
          </select>
        </div>
        
        <div className="menu-form-full" style={{ marginTop: 'var(--space-sm)' }}>
          <button type="submit" style={buttonStyle}>
            Send Me the Menu →
          </button>
        </div>
      </form>
    </div>
  );
}