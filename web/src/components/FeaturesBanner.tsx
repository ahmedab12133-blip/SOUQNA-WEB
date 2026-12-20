import React from 'react';
import { Handshake, Headphones, ShieldCheck, Zap } from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    line1: 'نشر إعلانك بسرعة',
    line2: 'وبسهولة',
  },
  {
    icon: Handshake,
    line1: 'معاملات موثوقة',
    line2: 'ومأمونة',
  },
  {
    icon: ShieldCheck,
    line1: 'بياناتك آمنة',
    line2: 'ومحمية',
  },
  {
    icon: Headphones,
    line1: 'دعم فني متميز',
    line2: 'على مدار الساعة',
  },
];

/**
 * Floating navy + gold features banner matching the bottom section
 * of the approved SOUQNA visual reference.
 */
export const FeaturesBanner: React.FC = () => {
  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10">
      <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-l from-navy-950 via-[#092C4C] to-navy-950 px-6 py-7 sm:px-10 sm:py-8 text-white shadow-search border-2 border-gold-500/45">
        {/* Decorative emerald outer glow accents */}
        <div className="pointer-events-none absolute -right-14 -bottom-14 h-44 w-44 rounded-full bg-emeraldBrand-700/35 blur-2xl" />
        <div className="pointer-events-none absolute -left-14 -top-14 h-44 w-44 rounded-full bg-emeraldBrand-600/30 blur-2xl" />
        <div className="pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400/80 to-transparent" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-7">
          {/* Right (RTL Start): Golden Headline + Swoosh */}
          <div className="text-center lg:text-right shrink-0">
            <h2 className="font-display font-black text-[24px] sm:text-[29px] text-gold-400 leading-tight">
              سُوقنا .. دائماً أقرب إليك
            </h2>
            <svg
              viewBox="0 0 260 18"
              className="mt-1.5 h-4 w-[220px] sm:w-[250px] mx-auto lg:mx-0"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 13C72 2 182 2 256 12"
                stroke="#E5BC5B"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.85"
              />
            </svg>
          </div>

          {/* 4 Features separated by subtle vertical hairlines */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 w-full lg:w-auto lg:flex-1 lg:max-w-[900px]">
            {FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.line1}
                  className={`flex items-center justify-center lg:justify-center gap-3 px-3 ${
                    idx !== 0 ? 'lg:border-r lg:border-white/15' : ''
                  }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 border border-gold-400/25">
                    <Icon className="h-6 w-6 text-gold-400" />
                  </div>
                  <div className="text-right leading-snug">
                    <div className="font-display text-[13.5px] sm:text-[14.5px] font-bold text-white">
                      {feat.line1}
                    </div>
                    <div className="font-display text-[13px] font-semibold text-white/80">
                      {feat.line2}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
