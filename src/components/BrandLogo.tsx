import React from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header' }) => {
  return (
    <span className="inline-flex items-center whitespace-nowrap shrink-0">
      <img
        src="/assets/al-dhafer-logo.png"
        alt="Al-Dhafer International for Investment & Development LLC"
        referrerPolicy="no-referrer"
        className={
          variant === 'footer'
            ? 'h-16 sm:h-[74px] w-auto object-contain shrink-0'
            : 'h-12 sm:h-[54px] lg:h-[58px] w-auto object-contain shrink-0'
        }
      />
    </span>
  );
};
