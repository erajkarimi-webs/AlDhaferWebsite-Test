import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HOME_FAQS } from '../data/companyData';
import { SubsectionHeading } from './SectionHeading';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(HOME_FAQS[0].id);
  const [showExtended, setShowExtended] = useState<boolean>(false);

  const visibleFaqs = showExtended ? HOME_FAQS : HOME_FAQS.slice(0, 3);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="technical-faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-24 bg-white/75 backdrop-blur-[1px] py-12 lg:py-16"
    >
      <div className="max-w-[960px] mx-auto px-6 lg:px-10">
        <SubsectionHeading
          parentLabel="04 / About · Specifications & Compliance"
          title="Frequently Asked Questions"
          headingId="faq-heading"
          rightSlot={
            <button
              type="button"
              onClick={() => setShowExtended((prev) => !prev)}
              className="text-sm font-semibold text-[#1E5A96] hover:text-[#154372] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {showExtended ? 'Show Core (3)' : 'View All FAQs (6)'}
            </button>
          }
        />

        <div className="bg-white/95 rounded-lg border border-[#E2E8F0] px-6 divide-y divide-[#E2E8F0]">
          {visibleFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `${faq.id}-panel`;
            return (
              <div key={faq.id} className="py-1">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5A96]"
                  >
                    <span className="font-[family-name:var(--font-display)] text-base sm:text-lg font-semibold text-[#1F2933]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#1E5A96]' : 'text-[#4B5563]'
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    className="pb-6 pr-8 text-sm sm:text-base text-[#4B5563] leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
