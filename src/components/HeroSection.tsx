import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SITE_IMAGES } from '../data/companyData';

interface HeroSectionProps {
  onExploreCapabilities: () => void;
  onRequestQuote: () => void;
}

const HERO_BULLETS = [
  'ATEX Zone 0 3D Laser Tank Calibration (99.95% Accuracy)',
  'Fuel Station Automation, ATG Systems & Wetstock Audits',
  'Turnkey EPC Projects, Water Resources & Petrochemical Trading',
  'Operating Across Oman, Saudi Arabia & Pakistan Since 2011',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCapabilities,
  onRequestQuote,
}) => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative w-full min-h-[500px] lg:min-h-[580px] flex items-center overflow-hidden border-b border-[#0F3D68]"
    >
      {/* Background Video Container with Poster Fallback */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/assets/hero-poster.webp"
        className="absolute inset-0 w-full h-full object-cover object-center"
      >
        <source src="/assets/hero-video.mp4" type="video/mp4" />
        <source src={SITE_IMAGES.heroDroneVideo} type="video/mp4" />
        Your browser does not support video playback.
      </video>

      {/* Rich Corporate Navy & Crimson Gradient Scrim for WCAG AA+ contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(15, 61, 104, 0.94) 0%, rgba(22, 91, 156, 0.88) 55%, rgba(15, 41, 66, 0.84) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1340px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
            <span aria-hidden="true" className="w-2 h-0.5 bg-[#B91C1C]" />
            Muscat, Oman · Since 2011
          </p>

          <h1
            id="hero-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.8vw,3.35rem)] font-bold tracking-tight text-white leading-[1.12] text-balance"
          >
            Oman's Specialist in Industrial Metrology, Fuel Station Services &amp; EPC
          </h1>

          <ul className="mt-6 space-y-2.5">
            {HERO_BULLETS.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-100 font-medium leading-snug">
                <CheckCircle2 className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreCapabilities}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F3D68] hover:bg-[#165B9C] border border-sky-300/30 rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Our Services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
