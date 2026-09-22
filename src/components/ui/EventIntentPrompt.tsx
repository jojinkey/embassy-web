'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';

export default function EventIntentPrompt() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // TEMPORARILY DISABLED: Check if the user has already seen/dismissed the prompt
    // const hasSeenPrompt = sessionStorage.getItem('eventPromptDismissed');
    
    // if (!hasSeenPrompt) {
      // Set a 5-second timer
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 5000);
      
      return () => clearTimeout(timer);
    // }
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    sessionStorage.setItem('eventPromptDismissed', 'true');
  };

  const handleNavigate = (href: string) => {
    handleDismiss();
    router.push(href);
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        animation: 'fadeIn 0.5s var(--ease-embassy)',
      }}
    >
      <div
        style={{
          position: 'relative',
          background: 'var(--color-white)',
          padding: '4rem 3rem',
          maxWidth: '560px',
          width: '100%',
          textAlign: 'center',
          border: '1px solid rgba(177,18,38,0.2)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.2)',
          animation: 'slideUp 0.6s var(--ease-embassy)',
        }}
      >
        <button
          onClick={handleDismiss}
          aria-label="Close dialog"
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--color-text-muted)',
            padding: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'color 0.3s ease, transform 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--color-primary)';
            e.currentTarget.style.transform = 'rotate(90deg)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--color-text-muted)';
            e.currentTarget.style.transform = 'rotate(0deg)';
          }}
        >
          <X size={24} strokeWidth={1.5} />
        </button>

        <p className="type-eyebrow" style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>
          Welcome to Embassy
        </p>
        <h2 className="type-display" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: 'var(--color-text-dark)', marginBottom: '3rem', lineHeight: 1.1 }}>
          Which event brings you to <br />
          <span style={{ color: 'var(--color-primary)', fontStyle: 'italic' }}>Embassy Catering?</span>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button
            className="luxury-btn-red"
            onClick={() => handleNavigate('/events/corporate')}
            style={{ width: '100%', padding: '1.2rem', justifyContent: 'center', fontSize: '1.1rem' }}
          >
            Corporate Events
          </button>
          
          <button
            className="luxury-btn-red"
            onClick={() => handleNavigate('/events/social')}
            style={{ width: '100%', padding: '1.2rem', justifyContent: 'center', fontSize: '1.1rem' }}
          >
            Social Events
          </button>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `
      }} />
    </div>
  );
}
