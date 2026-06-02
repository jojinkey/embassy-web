import type { Metadata } from 'next';
import NavBar from '@/components/primitives/NavBar';
import Moment01Hero from '@/components/Homepage/Moment01Hero';
import Moment02Whisper from '@/components/Homepage/Moment02Whisper';
import Moment03Mastery from '@/components/Homepage/Moment03Mastery';
import Moment04Scale from '@/components/Homepage/Moment04scale';
import Moment05Evidence from '@/components/Homepage/Moment05evidence';
import Moment06Invitation from '@/components/Homepage/Moment06invitation';
import Moment07Departure from '@/components/Homepage/Moment07departure';
import LenisInit from '@/components/providers/LenisInit';
import CursorSpotlight from '@/components/ui/CursorSpotlight';
import WhatsAppButton from '@/components/ui/WhatsappButton';

export const metadata: Metadata = {
  title: 'The Embassy Catering — Luxury Multi-Cuisine Catering Delhi NCR Since 1948',
  description:
    "Delhi's original luxury caterer since 1948. Award-winning multi-cuisine catering for weddings, corporate, and diplomatic events. Ten million guests served.",
  openGraph: {
    title: 'The Embassy Catering — Since 1948',
    description:
      "Delhi's original luxury caterer. Ten million guests. One standard.",
  },
};

/**
 * Homepage — THE SEVEN-MOMENT FILM
 *
 * Emotional arc:
 * 01 ARRIVAL     → curiosity, wonder
 * 02 WHISPER     → recognition of legacy
 * 03 MASTERY     → respect for craft
 * 04 SCALE       → awe of magnitude
 * 05 EVIDENCE    → trust through proof
 * 06 INVITATION  → desire to participate
 * 07 DEPARTURE   → sense of having been somewhere
 */
export default function HomePage() {
  return (
    <>
      {/* Lenis smooth scroll + GSAP custom eases (client-side init) */}
      <LenisInit />

      {/* Custom cursor spotlight */}
      <CursorSpotlight />

      {/* Global navigation */}
      <NavBar />

      {/* ─── THE SEVEN-MOMENT FILM ─── */}
      <main id="main-content" role="main">
        {/* 01 — ARRIVAL */}
        <Moment01Hero />

        {/* 02 — THE WHISPER */}
        <Moment02Whisper />

        {/* 03 — THE MASTERY */}
        <Moment03Mastery />

        {/* 04 — THE SCALE */}
        <Moment04Scale />

        {/* 05 — THE EVIDENCE */}
        <Moment05Evidence />

        {/* 06 — THE INVITATION */}
        <Moment06Invitation />
      </main>

      {/* 07 — THE DEPARTURE */}
      <Moment07Departure />

      {/* Persistent WhatsApp button (hidden on hero for 4s, hidden on /contact & /book) */}
      <WhatsAppButton />
    </>
  );
}