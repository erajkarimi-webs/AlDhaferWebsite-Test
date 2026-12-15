import React from 'react';
import { ArrowRight, Code2, Compass, GraduationCap, LucideIcon, ScanLine } from 'lucide-react';
import { PageRoute } from '../data/companyData';

interface HomeServicesSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

interface HomeServiceCard {
  title: string;
  summary: string;
  icon: LucideIcon;
  route: PageRoute;
  sectionId?: string;
}

const HOME_SERVICES: HomeServiceCard[] = [
  {
    title: '3D Laser Tank Calibration',
    summary: 'High-precision volumetric calibration and strapping tables.',
    icon: ScanLine,
    route: 'tank-calibration',
    sectionId: '3d-laser-scanning',
  },
  {
    title: 'Feasibility Studies & Plant Advisory',
    summary: 'Technical evaluations, petrochemical & coal-to-gas / glaze powder plant engineering advisory.',
    icon: Compass,
    route: 'advisory-trading',
    sectionId: 'petrochemical-plants',
  },
  {
    title: 'Professional & Technical Trainings',
    summary: 'Specialized industry and engineering capacity-building programs.',
    icon: GraduationCap,
    route: 'advisory-trading',
    sectionId: 'training-programs',
  },
  {
    title: 'WebApps & Custom Software Development',
    summary: 'Tailored web applications, automation tools, and enterprise digital solutions.',
    icon: Code2,
    route: 'digital-tools',
  },
];

export const HomeServicesSection: React.FC<HomeServicesSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="our-services"
      aria-labelledby="our-services-heading"
      className="scroll-mt-24 bg-white/72 backdrop-blur-[1px] border-b border-[#E2E8F0] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
            <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
            Our Services
          </p>
          <h2
            id="our-services-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance"
          >
            Engineering Delivery, Advisory &amp; Digital Solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOME_SERVICES.map((service) => {
            const IconComponent = service.icon;
            return (
              <article
                key={service.title}
                className="group bg-white/95 border border-[#E2E8F0] hover:border-[#1E5A96] rounded-lg p-6 sm:p-7 shadow-2xs flex flex-col justify-between transition-colors duration-150"
              >
                <div>
                  <div className="w-11 h-11 rounded-md bg-[#F6F9FC] border border-[#E2E8F0] flex items-center justify-center text-[#1E5A96]">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold text-[#1F2933] tracking-tight leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => onNavigate(service.route, service.sectionId)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5A96] hover:text-[#154372] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
                  >
                    View Services
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
