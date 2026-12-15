import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../data/companyData';

interface HomeAboutSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const PILLAR_CARDS: {
  number: string;
  title: string;
  summary: string;
  route: PageRoute;
  sectionId?: string;
}[] = [
  {
    number: '01.',
    title: 'DOVER 3DLS Tank Calibration',
    summary:
      'Non-intrusive 3D laser tank calibration (99.95% accuracy, ATEX Zone 0) for underground and aboveground fuel storage tanks.',
    route: 'tank-calibration',
    sectionId: '3d-laser-scanning',
  },
  {
    number: '02.',
    title: 'Pilot-to-EPC Industrial Delivery',
    summary:
      'Turnkey engineering and execution for glaze powder plants, coal-to-gas power facilities, and small-to-medium petrochemical complexes.',
    route: 'advisory-trading',
    sectionId: 'petrochemical-plants',
  },
  {
    number: '03.',
    title: 'Blue Horizon & SahraKav JVs',
    summary:
      'Strategic partnerships for building & water EPC (Blue Horizon International Group) and geophysical/mining exploration (SahraKav JV).',
    route: 'about',
    sectionId: 'joint-ventures',
  },
  {
    number: '04.',
    title: 'Regional Operations & Trading',
    summary:
      'Muscat HQ operations supporting Oman, GCC, Asia, and Africa with OEM metrology supply and strategic commodity trading.',
    route: 'advisory-trading',
    sectionId: 'industrial-trading',
  },
];

export const HomeAboutSection: React.FC<HomeAboutSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="about-company-overview"
      aria-labelledby="home-about-heading"
      className="bg-white/75 backdrop-blur-[1px] border-b border-[#E2E8F0] py-12 lg:py-16"
    >
      <div className="max-w-[1340px] mx-auto px-6 lg:px-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#0F3D68]">
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B91C1C]" />
              At-a-Glance Highlights
            </p>
            <h2
              id="home-about-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance"
            >
              Multi-Disciplinary Expertise &amp; Core Capabilities
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Headquartered in Muscat, Al-Dhafer International for Investment &amp; Development LLC
              unites ATEX 3D laser metrology, water resources engineering, turnkey industrial EPC,
              and advanced digital platforms across Oman and the GCC.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3D68] hover:text-[#165B9C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D68]"
          >
            Learn More About Us
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 4 Compact Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLAR_CARDS.map((pillar) => (
            <button
              key={pillar.title}
              type="button"
              onClick={() => onNavigate(pillar.route, pillar.sectionId)}
              className="group text-left bg-white/95 border border-[#E2E8F0] hover:border-[#0F3D68] rounded-lg p-6 shadow-2xs transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D68]"
            >
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#B91C1C] tabular-nums">
                  {pillar.number}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-base sm:text-[17px] font-bold text-[#1F2933] group-hover:text-[#0F3D68] leading-snug transition-colors">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">{pillar.summary}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D68] group-hover:translate-x-0.5 transition-transform">
                Explore Capability
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
