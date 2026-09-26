// EMBASSY CATERING — src/app/page.tsx — Optimized June 8, 2026
import type { Metadata } from 'next';
import NavBar from '@/components/primitives/NavBar';
import Hero from '@/components/Homepage/Hero'; // Corrected import to match our optimized Moment 01 file
import TrustedByMarquee from '@/components/Homepage/TrustedByMarquee';
import dynamic from 'next/dynamic';

const Moment02Whisper = dynamic(() => import('@/components/Homepage/Moment02Whisper'), { ssr: true });
const Moment03Mastery = dynamic(() => import('@/components/Homepage/Moment03Mastery'), { ssr: true });
const Moment04Scale = dynamic(() => import('@/components/Homepage/Moment04scale'), { ssr: true });
const MenuFlipSection = dynamic(() => import('@/components/shared/MenuFlipSection'), { ssr: true });
const Moment05Evidence = dynamic(() => import('@/components/Homepage/Moment05evidence'), { ssr: true });
const Moment06Invitation = dynamic(() => import('@/components/Homepage/Moment06invitation'), { ssr: true });
const Moment07Departure = dynamic(() => import('@/components/Homepage/Moment07departure'), { ssr: true });
const CursorSpotlight = dynamic(() => import('@/components/ui/CursorSpotlight'));
const WhatsappButton = dynamic(() => import('@/components/ui/WhatsappButton'));

export const metadata: Metadata = {
  title: 'The Embassy Catering — Every Celebration Carries a Legacy | Since 1948',
  description:
    "The Embassy Catering — luxury multi-cuisine caterer since 1948. 25,000+ weddings, 50+ cuisines, 6,000+ dishes. Award-winning catering for weddings, corporate, and diplomatic events.",
  openGraph: {
    title: 'The Embassy Catering — Every Celebration Carries a Legacy',
    description:
      "Luxury caterer since 1948. 25,000+ weddings. 50+ cuisines. One uncompromising standard.",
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
      {/* Scroll orchestration */}

      {/* Signature Interaction Layer */}
      <CursorSpotlight />

      {/* Global Navigation */}
      <NavBar />

      {/* ─── THE SEVEN-MOMENT FILM ─── */}
      <main id="main-content" role="main">
        {/* 01 — ARRIVAL */}
        <Hero />

        {/* 02 — THE WHISPER */}
        <Moment02Whisper />

        {/* 03 — THE MASTERY */}
        <Moment03Mastery />

        {/* MENU FLIP PREVIEW — From Our Kitchens */}
        <MenuFlipSection variant="homepage" />

        {/* 04 — THE SCALE */}
        <Moment04Scale />

        {/* TRUSTED BY MARQUEE */}
        <TrustedByMarquee />

        {/* 05 — THE EVIDENCE */}
        <Moment05Evidence />

        {/* 06 — THE INVITATION */}
        <Moment06Invitation />
      </main>

      {/* 07 — THE DEPARTURE */}
      <Moment07Departure />

      {/* Persistent global CTA */}
      <WhatsappButton />
    </>
  );
}