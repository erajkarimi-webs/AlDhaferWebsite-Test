import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_IMAGES } from '../data/companyData';

interface HeroSectionProps {
  onExploreCapabilities: () => void;
  onRequestQuote: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCapabilities,
  onRequestQuote,
}) => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative w-full min-h-[480px] lg:min-h-[560px] flex items-center overflow-hidden border-b border-[#0F3D68]"
    >
      {/* Background Video Container with Poster Fallback */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={SITE_IMAGES.homeHeroCollage}
        className="absolute inset-0 w-full h-full object-cover object-center"
      >
        <source src="/assets/hero-video.mp4" type="video/mp4" />
        <source src={SITE_IMAGES.heroDroneVideo} type="video/mp4" />
        Your browser does not support video playback.
      </video>

      {/* Rich Corporate Navy & Crimson Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(15, 61, 104, 0.92) 0%, rgba(22, 91, 156, 0.86) 55%, rgba(15, 41, 66, 0.80) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1340px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
            <span aria-hidden="true" className="w-2 h-0.5 bg-[#B91C1C]" />
            Al-Dhafer International for Investment &amp; Development LLC · Muscat, Oman
          </p>

          <h1
            id="hero-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.8vw,3.35rem)] font-bold tracking-tight text-white leading-[1.12] text-balance"
          >
            Multi-Disciplinary Engineering, EPC &amp; Industrial Solutions Across Oman and the Region
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-100/95 leading-relaxed max-w-2xl">
            Multi-disciplinary engineering, water and wastewater infrastructure, energy systems,
            and precision industrial technologies for public and private sector projects across Oman and the GCC.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreCapabilities}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F3D68] hover:bg-[#165B9C] border border-sky-300/30 rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Capabilities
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
