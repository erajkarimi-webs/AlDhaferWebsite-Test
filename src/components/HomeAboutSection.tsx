import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../data/companyData';

interface HomeAboutSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const SECTOR_DIVISIONS: {
  number: string;
  title: string;
  summary: string;
  route: PageRoute;
  sectionId?: string;
}[] = [
  {
    number: '01.',
    title: 'EPC Projects — Buildings, Factories & Industrial Plants',
    summary:
      'Turnkey engineering, procurement, construction, petrochemical complexes, glaze powder factories, and coal-to-gas power facilities.',
    route: 'advisory-trading',
    sectionId: 'petrochemical-plants',
  },
  {
    number: '02.',
    title: 'Water, Wastewater & Desalination',
    summary:
      'Collection networks, treatment plants, decentralized WWT packages, desalination systems, dams, and hydraulic structures.',
    route: 'civil-water',
    sectionId: 'hydrological-modeling',
  },
  {
    number: '03.',
    title: 'Gas Station Services & Products',
    summary:
      'ATEX 3D laser tank calibration, Automatic Tank Gauging (ATGs), wetstock reconciliation, and fuel station technical services.',
    route: 'tank-calibration',
    sectionId: '3d-laser-scanning',
  },
  {
    number: '04.',
    title: 'Contract Management, Advisory & Digital Systems',
    summary:
      'Contract administration, bankable feasibility studies, technical trainings, and custom engineering software applications.',
    route: 'advisory-trading',
    sectionId: 'feasibility-studies',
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
            <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
              Who We Are
            </p>
            <h2
              id="home-about-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance"
            >
              Sector-by-Sector Engineering &amp; Project Delivery
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Headquartered in Muscat, Al-Dhafer International for Investment &amp; Development LLC
              delivers integrated EPC construction, industrial plants, water engineering, and
              precision fuel metrology across Oman and the GCC. From conceptual design and contract
              governance through commissioning and custom software, our multi-disciplinary teams
              execute public and private sector mandates end to end.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5A96] hover:text-[#154372] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
          >
            Learn More About Us
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Clean 4-Column Sector-by-Sector Division Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SECTOR_DIVISIONS.map((sector) => (
            <button
              key={sector.title}
              type="button"
              onClick={() => onNavigate(sector.route, sector.sectionId)}
              className="group text-left bg-white/95 border border-[#E2E8F0] hover:border-[#1E5A96] rounded-lg p-6 shadow-2xs transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
            >
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#B8292F] tabular-nums">
                  {sector.number}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-base sm:text-[17px] font-bold text-[#1F2933] group-hover:text-[#1E5A96] leading-snug transition-colors">
                  {sector.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">{sector.summary}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E5A96] group-hover:translate-x-0.5 transition-transform">
                Explore Division
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
