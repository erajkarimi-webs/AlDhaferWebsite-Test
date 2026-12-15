import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CORE_DIVISIONS, DivisionCardData, PageRoute } from '../data/companyData';

interface CoreDivisionsSectionProps {
  onSelectDivision: (route: PageRoute, sectionId?: string) => void;
}

export const CoreDivisionsSection: React.FC<CoreDivisionsSectionProps> = ({
  onSelectDivision,
}) => {
  return (
    <section
      id="core-capabilities"
      aria-labelledby="capabilities-heading"
      className="scroll-mt-24 bg-[#F8FAFC] border-b border-[#E2E8F0] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
            Core Capabilities
          </p>
          <h2
            id="capabilities-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance"
          >
            Four Specialized Engineering &amp; Industrial Divisions
          </h2>
        </div>

        {/* Clean 2x2 Industrial Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CORE_DIVISIONS.map((card: DivisionCardData) => (
            <article
              key={card.id}
              className="group bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#1E5A96]"
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden bg-[#1F2933] border-b border-[#E2E8F0]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-6 sm:p-7">
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#1E5A96]">
                    <span className="text-[#B8292F]">{card.number}.</span> {card.subtitle}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-[#1F2933] tracking-tight">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed">{card.summary}</p>
                </div>
              </div>

              <div className="px-6 sm:px-7 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#4B5563] tabular-nums">
                  {card.metricValue}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectDivision(card.route, card.sectionId)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5A96] hover:text-[#154372] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
                >
                  Explore Division
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
