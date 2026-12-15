import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute, TEAM_LEADERSHIP } from '../data/companyData';

interface HomeLeadershipSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const HomeLeadershipSection: React.FC<HomeLeadershipSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="our-leadership"
      aria-labelledby="home-leadership-heading"
      className="bg-white/75 backdrop-blur-[1px] border-b border-[#E2E8F0] py-12 lg:py-16"
    >
      <div className="max-w-[1340px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
              <span aria-hidden="true" className="w-1.5 h-1.5 bg-[#B8292F]" />
              Leadership &amp; Key People
            </p>
            <h2
              id="home-leadership-heading"
              className="mt-1.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance"
            >
              Executive &amp; Engineering Leadership
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('about', 'company-leadership')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E5A96] hover:text-[#154372] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
          >
            Meet Our Full Team
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_LEADERSHIP.map((member) => (
            <article
              key={member.name}
              className="bg-white/95 border border-[#E2E8F0] rounded-lg p-5 shadow-2xs flex items-start gap-4"
            >
              <div className="w-16 h-16 rounded-full overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9] shrink-0">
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
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-sm sm:text-base font-bold text-[#1F2933] leading-snug">
                  {member.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#475569] leading-snug">
                  {member.credentials}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
