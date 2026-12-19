import React, { useState } from 'react';
import { ArrowRight, BarChart3, Cpu, Droplets, Factory, ShieldCheck } from 'lucide-react';
import { PageRoute } from '../data/companyData';

interface WhatWeDoSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const WHAT_WE_DO_CARDS = [
  {
    number: '01',
    title: 'Fuel Station Services & Engineering',
    description:
      'End-to-end technical execution for retail and commercial fuel networks—including ATEX Zone 0 non-invasive 3D laser tank calibration (99.95% accuracy, zero downtime), ATG commissioning, wetstock reconciliation, and station automation.',
    route: 'tank-calibration' as PageRoute,
    sectionId: '3d-laser-scanning',
    icon: BarChart3,
  },
  {
    number: '02',
    title: 'Civil & Water Resources Engineering',
    description:
      'Hydrology, hydraulic structures, flood risk modeling, water and wastewater networks, desalination and treatment engineering, environmental studies, and technical feasibility assessments.',
    route: 'civil-water' as PageRoute,
    sectionId: 'hydrological-modeling',
    icon: Droplets,
  },
  {
    number: '03',
    title: 'EPC & Turnkey Projects',
    description:
      'Complete engineering, procurement, and construction management for commercial buildings, factories, fuel depots, and industrial plants—from concept study to commissioning and handover.',
    route: 'advisory-trading' as PageRoute,
    sectionId: 'petrochemical-plants',
    icon: Factory,
  },
  {
    number: '04',
    title: 'Trading in Petrochemicals',
    description:
      'Regional sourcing, supply chain coordination, and cross-border trading of petrochemicals, refined fuel products, lubricants, bitumen, and industrial chemical inputs.',
    route: 'advisory-trading' as PageRoute,
    sectionId: 'industrial-trading',
    icon: Cpu,
  },
  {
    number: '05',
    title: 'Industrial Services',
    description:
      'Specialized field metrology, asset integrity, contract management, preventive maintenance, and applied engineering and management training for industrial operators.',
    route: 'advisory-trading' as PageRoute,
    sectionId: 'training-programs',
    icon: ShieldCheck,
  },
];

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({ onNavigate }) => {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const toggleFlip = (number: string) => {
    setFlippedMap((prev) => ({ ...prev, [number]: !prev[number] }));
  };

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
            Delivering precision engineering, metrology, and turnkey execution for energy, water, and industrial sectors. Hover or click any card to view details.
          </p>
        </div>

        {/* Top Row: 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-6">
          {WHAT_WE_DO_CARDS.slice(0, 3).map((card) => {
            const IconComponent = card.icon;
            const isFlipped = !!flippedMap[card.number];
            return (
              <div
                key={card.number}
                className="h-[280px] [perspective:1000px] cursor-pointer group"
                onClick={() => toggleFlip(card.number)}
              >
                <div
                  className={`relative w-full h-full duration-500 [transform-style:preserve-3d] shadow-sm hover:shadow-md rounded-lg transition-transform ${
                    isFlipped ? '[transform:rotateY(180deg)]' : 'group-hover:[transform:rotateY(180deg)]'
                  }`}
                >
                  {/* Front Face */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-white rounded-lg border border-[#E2E8F0] p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-[family-name:var(--font-mono)] text-sm font-bold text-[#B91C1C]">
                          {card.number}
                        </span>
                        <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0F3D68]">
                          <IconComponent className="w-5 h-5" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933]">
                        {card.title}
                      </h3>
                    </div>
                    <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#0F3D68]">
                      <span>Hover or click to view details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Back Face */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-[#0F3D68] text-white rounded-lg border border-[#0F3D68] p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-[family-name:var(--font-mono)] text-xs text-sky-200">
                          {card.number} · Overview
                        </span>
                        <IconComponent className="w-4 h-4 text-sky-300" aria-hidden="true" />
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white mb-2">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-sky-800">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate(card.route, card.sectionId);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-sky-200 transition-colors cursor-pointer"
                      >
                        Explore service →
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Row: 2 Centered Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[850px] mx-auto">
          {WHAT_WE_DO_CARDS.slice(3).map((card) => {
            const IconComponent = card.icon;
            const isFlipped = !!flippedMap[card.number];
            return (
              <div
                key={card.number}
                className="h-[280px] [perspective:1000px] cursor-pointer group"
                onClick={() => toggleFlip(card.number)}
              >
                <div
                  className={`relative w-full h-full duration-500 [transform-style:preserve-3d] shadow-sm hover:shadow-md rounded-lg transition-transform ${
                    isFlipped ? '[transform:rotateY(180deg)]' : 'group-hover:[transform:rotateY(180deg)]'
                  }`}
                >
                  {/* Front Face */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-white rounded-lg border border-[#E2E8F0] p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-[family-name:var(--font-mono)] text-sm font-bold text-[#B91C1C]">
                          {card.number}
                        </span>
                        <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-[#0F3D68]">
                          <IconComponent className="w-5 h-5" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#1F2933]">
                        {card.title}
                      </h3>
                    </div>
                    <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#0F3D68]">
                      <span>Hover or click to view details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Back Face */}
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-[#0F3D68] text-white rounded-lg border border-[#0F3D68] p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-[family-name:var(--font-mono)] text-xs text-sky-200">
                          {card.number} · Overview
                        </span>
                        <IconComponent className="w-4 h-4 text-sky-300" aria-hidden="true" />
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white mb-2">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-sky-800">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate(card.route, card.sectionId);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-sky-200 transition-colors cursor-pointer"
                      >
                        Explore service →
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
