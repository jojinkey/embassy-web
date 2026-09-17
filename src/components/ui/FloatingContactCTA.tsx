'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import LeadCaptureModal from './LeadCaptureModal';

export default function FloatingContactCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.button
        initial={{ y: 100, opacity: 0, scale: 0.8 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20,
          delay: 1.5 // Pops up after the main page animations settle
        }}
        onClick={() => setIsModalOpen(true)}
        style={{
          position: 'fixed',
          bottom: '36px',
          right: '110px', // Offset to not overlap with WhatsApp button which might be at bottom right
          zIndex: 100,
          background: 'linear-gradient(135deg, var(--color-gold) 0%, #ffdf7a 50%, var(--color-gold) 100%)',
          backgroundSize: '200% 100%',
          color: 'var(--color-primary)',
          border: '2px solid rgba(255, 255, 255, 0.4)',
          padding: '20px 44px',
          fontFamily: 'var(--font-body)',
          fontSize: '14px',
          fontWeight: 700,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          borderRadius: '999px',
          cursor: 'pointer',
          boxShadow: '0 12px 40px rgba(201, 168, 76, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.5)',
          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          animation: 'cta-pulse-gold 2.5s infinite, shimmer-bg 6s infinite linear',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-6px) scale(1.05)';
          e.currentTarget.style.boxShadow = '0 16px 56px rgba(201, 168, 76, 0.7), inset 0 2px 4px rgba(255, 255, 255, 0.6)';
          e.currentTarget.style.animation = 'shimmer-bg 6s infinite linear';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 12px 40px rgba(201, 168, 76, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.5)';
          e.currentTarget.style.animation = 'cta-pulse-gold 2.5s infinite, shimmer-bg 6s infinite linear';
        }}
        aria-label="Get in touch with us"
      >
        Get In Touch
      </motion.button>

      <LeadCaptureModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer-bg {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }

        @keyframes cta-pulse-gold {
          0% { box-shadow: 0 0 0 0 rgba(201, 168, 76, 0.6), inset 0 2px 4px rgba(255, 255, 255, 0.5); }
          70% { box-shadow: 0 0 0 20px rgba(201, 168, 76, 0), inset 0 2px 4px rgba(255, 255, 255, 0.5); }
          100% { box-shadow: 0 0 0 0 rgba(201, 168, 76, 0), inset 0 2px 4px rgba(255, 255, 255, 0.5); }
        }
        
        @media (max-width: 768px) {
          button[aria-label="Get in touch with us"] {
            bottom: 24px !important;
            right: 80px !important; /* Adjusting for mobile WhatsApp button */
            padding: 16px 28px !important;
            font-size: 11px !important;
          }
        }
      `}} />
    </>
  );
}
