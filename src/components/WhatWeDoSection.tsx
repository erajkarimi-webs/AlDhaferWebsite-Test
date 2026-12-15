import React from 'react';
import { ArrowRight, BarChart3, Cpu, Droplets, Factory } from 'lucide-react';
import { PageRoute } from '../data/companyData';

interface WhatWeDoSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const WHAT_WE_DO_CARDS = [
  {
    number: '01',
    title: 'Tank Calibration',
    description:
      'Accurate 3D laser calibration of fuel tanks with no tank entry or downtime (99.95% accuracy, ATEX Zone 0 certified).',
    route: 'tank-calibration' as PageRoute,
    sectionId: '3d-laser-scanning',
    icon: BarChart3,
  },
  {
    number: '02',
    title: 'Fuel-Station Monitoring',
    description:
      'Automatic Tank Gauging systems that show your fuel stock in real time and help prevent losses.',
    route: 'products' as PageRoute,
    sectionId: 'product-atg',
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Water & Wastewater',
    description:
      'Compact treatment plants and water engineering for commercial, industrial and public sites.',
    route: 'civil-water' as PageRoute,
    sectionId: 'hydrological-modeling',
    icon: Droplets,
  },
  {
    number: '04',
    title: 'Turnkey EPC Projects',
    description:
      'Design and construction of buildings and industrial plants, from study to handover.',
    route: 'advisory-trading' as PageRoute,
    sectionId: 'petrochemical-plants',
    icon: Factory,
  },
];

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="our-services"
      aria-labelledby="what-we-do-heading"
      className="py-14 lg:py-18 bg-[#F6F9FC] border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#0F3D68]">
            Core Competencies
          </p>
          <h2
            id="what-we-do-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2933]"
          >
            What We Do
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed">
            Delivering precision engineering, metrology, and turnkey execution for energy, water, and industrial sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHAT_WE_DO_CARDS.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.number}
                className="bg-white rounded-lg border border-[#E2H8F0] p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-[family-name:var(--font-mono)] text-sm font-bold text-[#B91C1C]">
                      {card.number}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0F3D68] group-hover:bg-[#0F3D68] group-hover:text-white transition-colors">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#1F2933] group-hover:text-[#0F3D68] transition-colors">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => onNavigate(card.route, card.sectionId)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F3D68] hover:text-[#B91C1C] transition-colors cursor-pointer"
                  >
                    Explore service
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
