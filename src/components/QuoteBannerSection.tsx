import React from 'react';

interface QuoteBannerSectionProps {
  onOpenQuote: () => void;
}

export const QuoteBannerSection: React.FC<QuoteBannerSectionProps> = ({ onOpenQuote }) => {
  return (
    <section
      aria-labelledby="quote-banner-heading"
      className="bg-[#0F3D68] text-white py-14 lg:py-16 border-y border-[#165B9C]"
    >
      <div className="max-w-[1340px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
            Al-Dhafer International · Muscat, Oman
          </p>
          <h2
            id="quote-banner-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white tracking-tight"
          >
            Need a calibration or engineering quote?
          </h2>
          <p className="mt-2 text-sm text-slate-200 max-w-xl leading-relaxed">
            Contact our Muscat engineering team for 3D laser tank calibration, ATG audits, water infrastructure, or turnkey EPC project proposals.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenQuote}
          className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-md shadow-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Request a Quote
        </button>
      </div>
    </section>
  );
};
