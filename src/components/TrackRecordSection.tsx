import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CLIENT_PARTNERS } from '../data/companyData';

interface TrackRecordSectionProps {
  onOpenAbout: () => void;
}

const KEY_METRICS = [
  {
    value: '99.95%',
    label: 'Volumetric Accuracy',
    detail: 'API MPMS · ISO',
    accent: true,
  },
  {
    value: '~1.5 Hours',
    label: 'Scan Cycle per Tank',
    detail: 'Zero Confined Entry',
    accent: false,
  },
  {
    value: '1,000+',
    label: 'Tanks Calibrated',
    detail: 'Oman & Saudi Arabia',
    accent: false,
  },
  {
    value: 'ATEX Zone 0',
    label: 'AR 17 ATEX 084',
    detail: '22+ Years Leadership',
    accent: false,
  },
] as const;

export const TrackRecordSection: React.FC<TrackRecordSectionProps> = ({ onOpenAbout }) => {
  return (
    <section
      id="track-record"
      aria-labelledby="track-record-heading"
      className="bg-white border-b border-[#E2E8F0] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Compact Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
              Proven Track Record &amp; Standards
            </p>
            <h2
              id="track-record-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance"
            >
              Verified Precision Across Major Energy &amp; Infrastructure Operators
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenAbout}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5A96] hover:text-[#154372] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
          >
            Company Credentials &amp; Leadership
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 4-Column Hairline Key Metrics Strip */}
        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="px-6 py-6 sm:py-7">
              <p
                className={`font-[family-name:var(--font-display)] text-2xl sm:text-[28px] font-bold tracking-tight tabular-nums ${
                  metric.accent ? 'text-[#B8292F]' : 'text-[#1F2933]'
                }`}
              >
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#1F2933]">{metric.label}</p>
              <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#4B5563]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Major Energy & Industrial Client Strip */}
        <div>
          <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5563] mb-4">
            Regional Operators &amp; Engineering Partners
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CLIENT_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between"
              >
                <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2933]">
                  {partner.name}
                </p>
                <p className="mt-1 text-xs text-[#4B5563] leading-snug">{partner.sector}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
