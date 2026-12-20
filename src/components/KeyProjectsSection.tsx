import React from 'react';
import { ArrowRight, Building2, CheckCircle2, Clock } from 'lucide-react';
import { PageRoute } from '../data/companyData';

interface KeyProjectsSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const KEY_PROJECTS_DATA = [
  {
    client: 'Shell Oman',
    type: 'Fuel Tank Calibration',
    location: 'Oman',
    period: '2020–2022',
    status: 'Completed' as const,
    image: '/assets/aistudio/Shell_Oman_Projects_22b407cc.png',
    description:
      'Comprehensive non-intrusive 3D laser tank calibration across Shell Oman retail service station network meeting stringent API MPMS metrology standards.',
  },
  {
    client: 'Al Maha Petroleum',
    type: 'Fuel Tank Calibration',
    location: 'Oman',
    period: '2018–2027',
    status: 'Ongoing' as const,
    image: '/assets/aistudio/AlMaha_Projects_ca262625.png',
    description:
      'Long-term framework agreement for ATEX Zone 0 3DLS laser calibration, ATG probe integration, and wetstock calibration audits across Al Maha depots.',
  },
  {
    client: 'Oman Oil (OOMCO)',
    type: 'Fuel Tank Calibration',
    location: 'Oman',
    period: '2020–2023 & 2026–2028',
    status: 'Ongoing' as const,
    image: '/assets/aistudio/OmanOil_Projects_282c36ef.jpg',
    description:
      'Multi-year calibration partnership providing high-precision volumetric tank charts and MagLink console calibration for Oman Oil Marketing Company stations.',
  },
  {
    client: 'Dynea Pakistan',
    type: 'Glaze Powder Factory (EPC)',
    location: 'Pakistan',
    period: '2026–2027',
    status: 'Ongoing' as const,
    image: '/assets/aistudio/DYNEA_Glaze_Powder_Project_64942543.jpg',
    description:
      'Turnkey engineering, procurement, and construction (EPC) for an advanced industrial glaze powder production facility and process plant infrastructure.',
  },
  {
    client: 'Styrene Monomer Plant',
    type: 'World-Scale SM Production Facility',
    location: 'Regional / GCC',
    period: '2026–2029',
    status: 'Ongoing' as const,
    image: '/assets/aistudio/Styrene_Monomer_Production_Plant__e010a5d6_2K_d6e85024.jpg',
    description:
      'Leading technology transfer, project financing, and execution management for a confidential, world-scale Styrene Monomer (SM) facility (150,000–300,000 TPA) achieving backward integration for GPPS and HIPS operations under EB–SM licensing and EPC/EPCF execution.',
  },
  {
    client: 'Waste Plastic to Hydrocarbons Plant',
    type: 'Circular Economy Waste-to-Energy',
    location: 'Oman',
    period: '2025–2028',
    status: 'Ongoing' as const,
    image: '/assets/aistudio/Plastic_waste_to_hydrocarbons_plant_224e96d1_2K_d32f6952.jpg',
    description:
      'Deploying advanced Mexican licensed technology, AlDhafer International is developing an ongoing waste-to-energy initiative in Oman to convert plastic waste into high-value hydrocarbons (2025–2028), advancing circular economy objectives by diverting non-recyclable plastics from landfills and transforming them into usable industrial fuel and chemical feedstocks.',
  },
];

export const KeyProjectsSection: React.FC<KeyProjectsSectionProps> = ({ onNavigate }) => {
  return (
    <section
      aria-labelledby="key-projects-heading"
      className="py-14 lg:py-18 bg-white border-b border-[#E2E8F0]"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#0F3D68]">
              Track Record &amp; Execution
            </p>
            <h2
              id="key-projects-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F2933]"
            >
              Key Projects
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('advisory-trading', 'petrochemical-plants')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3D68] hover:text-[#B91C1C] transition-colors cursor-pointer shrink-0"
          >
            View All Projects
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {KEY_PROJECTS_DATA.map((project) => {
            const isOngoing = project.status === 'Ongoing';
            return (
              <div
                key={project.client + project.type}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  {/* Photo / Fallback Container */}
                  <div className="aspect-[16/10] bg-[#0F3D68] relative overflow-hidden flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={`${project.client} - ${project.type}`}
                      loading="lazy"
                      width="400"
                      height="250"
                      onError={(e) => {
                        // Fallback to navy placeholder if image fails to load
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#0F3D68]/90 text-white p-4 text-center opacity-0 hover:opacity-100 transition-opacity">
                      <p className="text-xs font-medium leading-relaxed">{project.description}</p>
                    </div>
                    {/* Status Badge */}
                    <div className="absolute top-3 right-3 z-10">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold font-[family-name:var(--font-mono)] shadow-sm ${
                          isOngoing
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-slate-200 text-slate-800 border border-slate-300'
                        }`}
                      >
                        {isOngoing ? (
                          <Clock className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="w-3 h-3 text-slate-700" aria-hidden="true" />
                        )}
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#4B5563] uppercase tracking-wider">
                      {project.location} · {project.period}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                      {project.client}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#0F3D68]">{project.type}</p>
                    <p className="mt-2.5 text-xs text-[#4B5563] leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 border-t border-[#E2E8F0]">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D68]">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {project.location} Operations
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
