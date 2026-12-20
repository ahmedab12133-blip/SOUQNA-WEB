import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  darkText?: boolean;
  className?: string;
}

/**
 * Official SOUQNA (سُوقنا) emblem matching the reference header:
 * Gold shopping bag with handle + subtle magnifying lens cutout,
 * paired with bold Arabic "سُوقنا" above uppercase "SOUQNA".
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  darkText = false,
  className = '',
}) => {
  const titleColor = darkText ? 'text-navy-900' : 'text-white';
  const subColor = darkText ? 'text-gold-600' : 'text-gold-300';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Wordmark sits on the right in RTL */}
      <div className="flex flex-col items-start leading-none">
        <span
          className={`font-display font-black tracking-tight ${titleColor} ${
            compact ? 'text-[22px]' : 'text-[26px] sm:text-[29px]'
          }`}
        >
          سُوقنا
        </span>
        <span
          className={`font-display font-bold uppercase tracking-[0.14em] ${subColor} ${
            compact ? 'text-[10px] mt-0.5' : 'text-[11px] sm:text-[12px] mt-0.5'
          }`}
        >
          SOUQNA
        </span>
      </div>

      {/* Golden Shopping Bag + Magnifying Glass Emblem */}
      <svg
        viewBox="0 0 56 56"
        className={compact ? 'h-9 w-9 shrink-0' : 'h-11 w-11 sm:h-12 sm:w-12 shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="souqnaGoldBag" x1="10" y1="6" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5D782" />
            <stop offset="50%" stopColor="#DDA839" />
            <stop offset="100%" stopColor="#B87E1B" />
          </linearGradient>
        </defs>
        {/* Bag Handle */}
        <path
          d="M19 19V14C19 9.02944 23.0294 5 28 5C32.9706 5 37 9.02944 37 14V19"
          stroke="url(#souqnaGoldBag)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Bag Body */}
        <path
          d="M11.5 18.5C11.8 16.5 13.5 15 15.5 15H40.5C42.5 15 44.2 16.5 44.5 18.5L47.6 43.2C48.1 46.8 45.3 50 41.6 50H14.4C10.7 50 7.9 46.8 8.4 43.2L11.5 18.5Z"
          fill="url(#souqnaGoldBag)"
        />
        {/* Inner Magnifying Glass Cutout */}
        <circle cx="26.5" cy="31.5" r="7.2" fill={darkText ? '#FAF8F5' : '#07223B'} />
        <circle cx="26.5" cy="31.5" r="3.6" fill="url(#souqnaGoldBag)" />
        <path
          d="M32 37L37.5 42.5"
          stroke={darkText ? '#FAF8F5' : '#07223B'}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Subtle Check Accent */}
        <path
          d="M21 20.5H35"
          stroke="#FFF3C8"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
      </svg>
    </div>
  );
};
