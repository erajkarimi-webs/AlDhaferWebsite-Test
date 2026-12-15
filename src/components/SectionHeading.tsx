import React from 'react';

interface MenuSectionHeadingProps {
  index: string;
  menuTitle: string;
  subsectionTitle: string;
  headingId: string;
  rightSlot?: React.ReactNode;
}

export const MenuSectionHeading: React.FC<MenuSectionHeadingProps> = ({
  index,
  menuTitle,
  subsectionTitle,
  headingId,
  rightSlot,
}) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 mb-10 border-b border-[#E2E8F0]">
      <div>
        <div className="flex items-center gap-3">
          <span className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.14em] text-[#B8292F] tabular-nums">
            {index}
          </span>
          <span aria-hidden="true" className="h-[1px] w-8 bg-[#E2E8F0]" />
          <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.12em] uppercase text-[#4B5563]">
            Division Overview
          </span>
        </div>

        {/* Tier 1: Dominant Bold Menu Title */}
        <h2
          id={headingId}
          className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-[42px] lg:text-[48px] font-extrabold tracking-tight leading-[1.05] text-[#1F2933] text-balance"
        >
          {menuTitle}
        </h2>

        {/* Tier 2: Immediate Subsection Descriptor */}
        <p className="mt-2.5 font-[family-name:var(--font-display)] text-base sm:text-lg lg:text-xl font-semibold tracking-tight text-[#4B5563]">
          {subsectionTitle}
        </p>
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
};

interface SubsectionHeadingProps {
  parentLabel: string;
  title: string;
  headingId: string;
  align?: 'left' | 'center';
  rightSlot?: React.ReactNode;
}

export const SubsectionHeading: React.FC<SubsectionHeadingProps> = ({
  parentLabel,
  title,
  headingId,
  align = 'left',
  rightSlot,
}) => {
  if (align === 'center') {
    return (
      <div className="max-w-2xl mx-auto text-center mb-10">
        <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E5A96]">
          {parentLabel}
        </p>
        <h3
          id={headingId}
          className="mt-1.5 font-[family-name:var(--font-display)] text-xl sm:text-2xl lg:text-[28px] font-bold tracking-tight text-[#1F2933] text-balance"
        >
          {title}
        </h3>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-8 border-b border-[#E2E8F0]">
      <div>
        <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E5A96]">
          {parentLabel}
        </p>
        <h3
          id={headingId}
          className="mt-1.5 font-[family-name:var(--font-display)] text-xl sm:text-2xl lg:text-[28px] font-bold tracking-tight text-[#1F2933]"
        >
          {title}
        </h3>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
};
