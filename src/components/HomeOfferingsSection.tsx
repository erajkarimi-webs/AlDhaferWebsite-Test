import React from 'react';
import {
  ArrowRight,
  Building2,
  Code2,
  Compass,
  Cpu,
  Droplets,
  Gauge,
  LucideIcon,
  ScanLine,
} from 'lucide-react';
import { PageRoute } from '../data/companyData';

interface HomeOfferingsSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

interface OfferingCardItem {
  title: string;
  summary: string;
  icon: LucideIcon;
  route: PageRoute;
  sectionId?: string;
  ctaLabel: string;
}

const PRODUCT_ROW: OfferingCardItem[] = [
  {
    title: 'Automatic Tank Gauging (ATGs)',
    summary: 'Real-time fuel inventory probes, consoles, and station monitoring systems.',
    icon: Gauge,
    route: 'products',
    sectionId: 'product-atg',
    ctaLabel: 'View Products',
  },
  {
    title: 'Decentralized Wastewater Treatment Packages',
    summary: 'Compact, modular biological and solar-powered units for commercial and industrial sites.',
    icon: Droplets,
    route: 'products',
    sectionId: 'product-wwtp',
    ctaLabel: 'View Products',
  },
  {
    title: 'Software & Engineering Apps',
    summary: 'TwinStream, AquaCalc, FRetailRisk, and custom engineering software platforms.',
    icon: Cpu,
    route: 'products',
    sectionId: 'product-digital-twins',
    ctaLabel: 'View Products',
  },
];

const SERVICE_ROW: OfferingCardItem[] = [
  {
    title: 'EPC Execution (Buildings & Plants)',
    summary: 'Turnkey buildings, petrochemical complexes, glaze powder, and coal-to-gas plants.',
    icon: Building2,
    route: 'advisory-trading',
    sectionId: 'petrochemical-plants',
    ctaLabel: 'Explore EPC',
  },
  {
    title: '3D Laser Tank Calibration & Field Services',
    summary: 'Non-intrusive DOVER FS 3DLS calibration (99.95% accuracy) and ATG audits.',
    icon: ScanLine,
    route: 'tank-calibration',
    sectionId: '3d-laser-scanning',
    ctaLabel: 'View Services',
  },
  {
    title: 'Contract Management, Feasibility Studies & Trainings',
    summary: 'Contract governance, bankable feasibility evaluations, and QHSE technical workshops.',
    icon: Compass,
    route: 'advisory-trading',
    sectionId: 'feasibility-studies',
    ctaLabel: 'View Services',
  },
  {
    title: 'WebApps & Custom Software Development',
    summary: 'Tailored web applications, hydraulic analytics, and enterprise automation tools.',
    icon: Code2,
    route: 'digital-tools',
    sectionId: 'digital-twins',
    ctaLabel: 'Explore Apps',
  },
];

export const HomeOfferingsSection: React.FC<HomeOfferingsSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="our-services"
      aria-labelledby="offerings-heading"
      className="scroll-mt-24 bg-transparent border-b border-[#E2E8F0] py-12 lg:py-16"
    >
      <div className="max-w-[1340px] mx-auto px-6 lg:px-10 space-y-12">
        {/* Row 1: Our Products (3 cards) */}
        <div id="our-products" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
                Our Products
              </p>
              <h2
                id="offerings-heading"
                className="mt-1.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance"
              >
                Products &amp; Engineering Systems
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5A96] hover:text-[#154372] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Full Product Catalog
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCT_ROW.map((item) => {
              const IconComponent = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-white/95 border border-[#E2E8F0] hover:border-[#1E5A96] rounded-lg p-6 shadow-2xs flex flex-col justify-between transition-colors duration-150"
                >
                  <div>
                    <div className="w-10 h-10 rounded-md bg-[#F6F9FC] border border-[#E2E8F0] flex items-center justify-center text-[#1E5A96]">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#1F2933] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route, item.sectionId)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5A96] hover:text-[#154372] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {item.ctaLabel}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Row 2: Our Services (4 cards) */}
        <div className="pt-2 border-t border-[#E2E8F0]/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pt-6">
            <div>
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
                <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
                Our Services
              </p>
              <h2 className="mt-1.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance">
                EPC Delivery, Field Calibration &amp; Advisory
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_ROW.map((item) => {
              const IconComponent = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-white/95 border border-[#E2E8F0] hover:border-[#1E5A96] rounded-lg p-6 shadow-2xs flex flex-col justify-between transition-colors duration-150"
                >
                  <div>
                    <div className="w-10 h-10 rounded-md bg-[#F6F9FC] border border-[#E2E8F0] flex items-center justify-center text-[#1E5A96]">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-base sm:text-[17px] font-bold text-[#1F2933] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569] leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route, item.sectionId)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5A96] hover:text-[#154372] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {item.ctaLabel}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
