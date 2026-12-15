import React from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { CORPORATE_INQUIRY_EMAIL } from '../utils/inquiryLogic';

interface HomeInquirySectionProps {
  onGoContact: () => void;
  onOpenQuote: () => void;
}

export const HomeInquirySection: React.FC<HomeInquirySectionProps> = ({
  onGoContact,
  onOpenQuote,
}) => {
  return (
    <section
      id="home-inquiry"
      aria-labelledby="home-inquiry-heading"
      className="bg-[#F8FAFC] py-16 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#E2E8F0] rounded-lg p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Focused Call to Action */}
          <div className="lg:col-span-7">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.12em] text-[#1E5A96]">
              Muscat Headquarters · Engineering Desk
            </p>
            <h2
              id="home-inquiry-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2933] text-balance"
            >
              Schedule Tank Calibration, Engineering Advisory or Industrial Supply
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-2xl">
              Submit site details or tender requirements directly to our engineering team in Muscat
              for a scoped technical and commercial response within one business day.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onGoContact}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1E5A96] hover:bg-[#154372] rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
              >
                Go to Contact Page
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#1F2933] bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1E5A96] hover:text-[#1E5A96] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
              >
                Quick Proposal Form
              </button>
            </div>
          </div>

          {/* Concise Muscat Office Summary */}
          <div className="lg:col-span-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-6 sm:p-7 space-y-4 text-sm">
            <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#1F2933] pb-3 border-b border-[#E2E8F0]">
              Muscat Office &amp; Direct Contact
            </h3>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#B8292F] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1F2933]">Sultanate of Oman HQ</p>
                <p className="text-[#4B5563] leading-relaxed">
                  Al Hail North St., Seeb, Muscat, Postal Code 121
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#1E5A96] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1F2933]">Engineering &amp; Commercial Desk</p>
                <a
                  href={`mailto:${CORPORATE_INQUIRY_EMAIL}`}
                  className="text-[#1E5A96] hover:text-[#154372] hover:underline font-medium"
                >
                  {CORPORATE_INQUIRY_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#1E5A96] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1F2933]">Direct Telephone</p>
                <a
                  href="tel:+96891175743"
                  className="text-[#1F2933] hover:text-[#1E5A96] hover:underline font-medium tabular-nums"
                >
                  +968-91175743
                </a>
                <p className="text-xs text-[#4B5563] mt-0.5">Sun–Thu · 9:00 AM – 5:00 PM GST</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
