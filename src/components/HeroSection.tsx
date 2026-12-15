import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_IMAGES } from '../data/companyData';

interface HeroSectionProps {
  onExploreServices: () => void;
  onContactUs: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreServices,
  onContactUs,
}) => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative w-full min-h-[460px] lg:min-h-[540px] flex items-center overflow-hidden border-b border-[#0F2942]"
    >
      {/* Full-Bleed Multi-Sector Background Visual */}
      <img
        src={SITE_IMAGES.homeHeroCollage}
        alt="Al-Dhafer International multi-sector civil, water resources, petrochemical and industrial plant, wastewater treatment, and metrology operations"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Rich Dark-Blue / Slate Gradient Scrim (~82% opacity) */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(15, 41, 66, 0.90) 0%, rgba(15, 41, 66, 0.84) 54%, rgba(30, 90, 150, 0.78) 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1340px] mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
            <span aria-hidden="true" className="w-2 h-0.5 bg-[#B8292F]" />
            Al-Dhafer International for Investment &amp; Development LLC · Muscat, Oman
          </p>

          <h1
            id="hero-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3.25rem)] font-bold tracking-tight text-white leading-[1.12] text-balance"
          >
            Multi-Disciplinary Engineering, EPC &amp; Industrial Solutions
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-100/95 leading-relaxed max-w-2xl">
            Delivering EPC projects in buildings and industrial plants, water &amp; wastewater
            infrastructure, gas station products &amp; calibration services, contract management,
            and custom engineering software across Oman and the GCC.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1E5A96] hover:bg-[#154372] border border-sky-300/30 rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Sectors &amp; Services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onContactUs}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#1F2933] bg-white hover:bg-[#F6F9FC] rounded-md shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
