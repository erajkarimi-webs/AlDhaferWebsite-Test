import React from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { CLIENT_PARTNERS, TEAM_LEADERSHIP } from '../data/companyData';
import { MenuSectionHeading } from './SectionHeading';

interface LeadershipSectionProps {
  onOpenAbout?: () => void;
}

export const LeadershipSection: React.FC<LeadershipSectionProps> = ({ onOpenAbout }) => {
  return (
    <section
      id="leadership-proof"
      aria-labelledby="leadership-heading"
      className="scroll-mt-24 bg-[#F8FAFC] border-b border-[#E2E8F0] py-14 lg:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <MenuSectionHeading
          index="04"
          menuTitle="About"
          subsectionTitle="Executive Leadership, Track Record & Energy Partners"
          headingId="leadership-heading"
          rightSlot={
            onOpenAbout && (
              <button
                type="button"
                onClick={onOpenAbout}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E5A96] hover:text-[#154372] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Full Company Profile
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )
          }
        />

        {/* Visual Leadership & Supervision Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {TEAM_LEADERSHIP.map((member) => (
            <div
              key={member.name}
              className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex items-center gap-3.5 p-4"
            >
              <div className="w-16 h-20 rounded-md overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9] shrink-0">
                <img
                  src={member.photo}
                  alt={`${member.name} — ${member.role}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider text-[#1E5A96] leading-snug">
                  {member.role}
                </p>
                <h4 className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold text-[#1F2933] leading-snug">
                  {member.name}
                </h4>
                <p className="mt-1 text-xs text-[#4B5563] leading-snug line-clamp-2">
                  {member.safetyPassports}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Concise Proof Quote + Partner Roster */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <blockquote className="text-base sm:text-lg text-[#1F2933] font-medium leading-relaxed">
              &ldquo;99.95% accuracy directly cuts wetstock losses and ensures regulatory
              compliance across Oman&apos;s fuel retail networks.&rdquo;
            </blockquote>
            <dl className="mt-6 grid grid-cols-3 gap-4 pt-5 border-t border-[#E2E8F0]">
              <div>
                <dt className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#4B5563]">
                  OEM Cert.
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-bold text-[#1F2933]">DOVER FS Milan</dd>
              </div>
              <div>
                <dt className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#4B5563]">
                  Standards
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-bold text-[#1F2933]">ATEX · API MPMS</dd>
              </div>
              <div>
                <dt className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#4B5563]">
                  Coverage
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-bold text-[#1F2933]">Oman &amp; KSA</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h4 className="font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933]">
                Trusted Energy &amp; Infrastructure Partners
              </h4>
              <Building2 className="w-4 h-4 text-[#1E5A96]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {CLIENT_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="p-3 rounded-md bg-[#F1F5F9] border border-[#E2E8F0]"
                >
                  <p className="text-xs sm:text-sm font-bold text-[#1F2933] leading-tight">
                    {partner.name}
                  </p>
                  <p className="mt-1 text-[11px] text-[#4B5563] leading-tight">{partner.sector}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
