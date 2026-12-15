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
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.8rem,3.4vw,3.1rem)] font-bold tracking-tight text-white leading-[1.15] text-balance"
          >
            Oman's Specialist in Industrial Metrology, 3D Laser Scanning, Fuel Station Services and Technology, EPC, Contract Management, and Trading
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-100/95 leading-relaxed max-w-3xl">
            Founded in 2011 and expanding into specialized fuel station services in 2018, AlDhafer International delivers underground and aboveground tank calibration, automation systems, AI and software engineering, turnkey EPC projects, feasibility studies, petrochemical trading, and engineering and management training. We operate across Oman, Saudi Arabia, and Pakistan alongside leading energy and oil &amp; gas operators including OOMCO, Al Maha Petroleum Products, Shell Oman, Mazaya Fuel, Petroley, Petrolat, Well, and DYNEA Pakistan.
          </p>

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
