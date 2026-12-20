import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Car,
  ChevronDown,
  Home,
  MapPin,
  Search,
  Smartphone,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SUDAN_CITIES } from '../data/cities';
import type { MainCategory } from '../types/marketplace';

interface HeroSectionProps {
  categories: MainCategory[];
}

/**
 * Hero welcome banner matching the approved SOUQNA visual reference:
 * - Khartoum Corinthia-inspired oval tower & Nile golden-hour horizon (right)
 * - Sweeping emerald & gold ribbons wrapping edges and lower corners
 * - Tilted glossy smartphone displaying SOUQNA + floating icon chips + cart (left)
 * - Bold Arabic headline in center
 * - Floating white capsule search & filter bar
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ categories }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (categoryId) params.set('category', categoryId);
    if (city) params.set('city', city);
    navigate(`/search${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <section className="relative overflow-hidden bg-[#D5E1EC] pb-8 pt-10 sm:pb-12 sm:pt-14 lg:min-h-[370px] lg:pt-12">
      {/* Golden-hour sky & Nile water backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 70% at 50% 42%, #F6EFE2 0%, #DFDFD7 34%, #B7CBE0 72%, #8BAEC9 100%)',
        }}
      />

      {/* Right side: Khartoum skyline + iconic oval Corinthia tower + Nile reflections */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMax slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nileWater" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6D8FA8" />
            <stop offset="35%" stopColor="#9AB5C7" />
            <stop offset="68%" stopColor="#B8C8C8" />
            <stop offset="100%" stopColor="#8AA3B2" />
          </linearGradient>
          <linearGradient id="sunGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE2B8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F8C88B" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="towerGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DCE8F2" />
            <stop offset="45%" stopColor="#7A9CB8" />
            <stop offset="100%" stopColor="#3B5B78" />
          </linearGradient>
          <linearGradient id="emeraldWave" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#08593D" />
            <stop offset="55%" stopColor="#0E6B47" />
            <stop offset="100%" stopColor="#14855B" />
          </linearGradient>
          <linearGradient id="goldWave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E6BD5A" />
            <stop offset="50%" stopColor="#CFA034" />
            <stop offset="100%" stopColor="#F2D787" />
          </linearGradient>
        </defs>

        {/* Warm sunset glow behind skyline */}
        <ellipse cx="1060" cy="240" rx="440" ry="180" fill="url(#sunGlow)" />

        {/* Distant City Skyline (Right / RTL Start) */}
        <g opacity="0.58" fill="#6F869B">
          <rect x="850" y="255" width="38" height="75" rx="2" />
          <rect x="895" y="232" width="44" height="98" rx="2" />
          <rect x="945" y="250" width="32" height="80" rx="2" />
          <rect x="984" y="218" width="46" height="112" rx="3" />
          <rect x="1038" y="246" width="38" height="84" rx="2" />
          <rect x="1084" y="228" width="40" height="102" rx="2" />
          <rect x="1132" y="258" width="34" height="72" rx="2" />
          <rect x="1296" y="245" width="38" height="85" rx="2" />
          <rect x="1342" y="220" width="46" height="110" rx="2" />
          <rect x="1396" y="238" width="44" height="92" rx="2" />
        </g>

        {/* Mid skyline silhouettes */}
        <g opacity="0.45" fill="#4E6A82">
          <rect x="920" y="275" width="30" height="55" />
          <rect x="960" y="262" width="36" height="68" />
          <rect x="1055" y="270" width="44" height="60" />
          <rect x="1110" y="264" width="36" height="66" />
          <rect x="1152" y="280" width="32" height="50" />
          <rect x="1276" y="274" width="28" height="56" />
        </g>

        {/* Iconic Oval Tower (Khartoum Corinthia inspired) */}
        <g transform="translate(1192, 62)">
          <path
            d="M48 268C16 248 0 185 8 115C16 48 44 10 66 0C88 10 116 48 124 115C132 185 116 248 84 268H48Z"
            fill="url(#towerGlass)"
          />
          <path
            d="M52 246C34 220 26 170 32 115C38 62 56 32 66 22C76 32 94 62 100 115C106 170 98 220 80 246H52Z"
            fill="#E9EEF2"
            fillOpacity="0.42"
          />
          {/* Horizontal glass ribs */}
          {Array.from({ length: 11 }).map((_, idx) => (
            <line
              key={idx}
              x1={18 + Math.abs(5 - idx) * 2.2}
              y1={42 + idx * 19}
              x2={114 - Math.abs(5 - idx) * 2.2}
              y2={42 + idx * 19}
              stroke="#FFFFFF"
              strokeOpacity="0.4"
              strokeWidth="1.4"
            />
          ))}
          <path d="M52 268V285H80V268" fill="#526C82" />
        </g>

        {/* Lower greenery bank */}
        <path
          d="M0 324 Q240 310 520 326 T1040 320 T1440 322 L1440 340 L0 340 Z"
          fill="#4A6856"
          fillOpacity="0.45"
        />

        {/* Nile River band */}
        <rect x="0" y="330" width="1440" height="90" fill="url(#nileWater)" />
        {/* Soft water shimmer lines */}
        <line x1="920" y1="348" x2="1120" y2="348" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
        <line x1="1180" y1="358" x2="1320" y2="358" stroke="#FDE2B8" strokeOpacity="0.45" strokeWidth="2.5" />
        <line x1="1000" y1="374" x2="1260" y2="374" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.8" />
        <line x1="660" y1="352" x2="860" y2="352" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.5" />

        {/* Left Emerald & Gold Flowing Ribbons (matching reference!) */}
        <path
          d="M0 0 H155 C195 110 215 260 390 420 H0 Z"
          fill="url(#emeraldWave)"
          fillOpacity="0.9"
        />
        <path
          d="M0 160 C80 260 135 340 285 420 H0 Z"
          fill="#063F2B"
          fillOpacity="0.45"
        />
        <path
          d="M120 0 C175 120 205 280 415 420"
          stroke="url(#goldWave)"
          strokeWidth="12"
          fill="none"
          opacity="0.92"
        />
        <path
          d="M0 320 C95 365 210 398 350 420"
          stroke="url(#goldWave)"
          strokeWidth="9"
          fill="none"
          opacity="0.88"
        />

        {/* Right Emerald & Gold Corner Flourish */}
        <path
          d="M1440 290 C1340 345 1260 385 1180 420 H1440 Z"
          fill="url(#emeraldWave)"
        />
        <path
          d="M1440 278 C1345 335 1255 375 1155 420"
          stroke="url(#goldWave)"
          strokeWidth="7"
          fill="none"
        />
      </svg>

      {/* Main Hero Foreground Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Center-Right Column (Headline + Search Bar) */}
          <div className="lg:col-span-8 lg:col-start-3 text-center pt-2 lg:pt-4">
            <h1 className="font-display font-black leading-[1.2] tracking-tight text-[34px] sm:text-[46px] lg:text-[52px] drop-shadow-[0_2px_10px_rgba(255,255,255,0.65)]">
              <span className="text-emeraldBrand-700">سُوقنا</span>{' '}
              <span className="text-navy-900">.. عالمك للتسوق والبيع</span>
            </h1>
            <p className="mt-2.5 font-display font-bold text-[18px] sm:text-[23px] text-navy-900/90 drop-shadow-[0_1px_8px_rgba(255,255,255,0.85)]">
              أعلن .. ابحث .. تسوق بكل سهولة
            </p>

            {/* Floating White Capsule Search & Filter Bar */}
            <form
              onSubmit={handleSubmit}
              className="mt-7 sm:mt-8 mx-auto max-w-[780px] rounded-[20px] bg-white/95 backdrop-blur-sm p-2 shadow-search border border-white/80"
            >
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0">
                {/* Category Select (Right in RTL) */}
                <div className="relative sm:w-[195px] shrink-0">
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    aria-label="اختيار القسم"
                    className="h-[46px] w-full appearance-none rounded-xl bg-transparent pr-4 pl-8 text-[14px] font-semibold text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-400 cursor-pointer"
                  >
                    <option value="">جميع الأقسام</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name_ar}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-700/70" />
                </div>

                <div className="hidden sm:block h-7 w-px bg-canvas-border" />

                {/* City Select */}
                <div className="relative sm:w-[175px] shrink-0">
                  <MapPin className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    aria-label="اختيار المدينة"
                    className="h-[46px] w-full appearance-none rounded-xl bg-transparent pr-9 pl-7 text-[14px] font-medium text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-400 cursor-pointer"
                  >
                    <option value="">جميع المدن</option>
                    {SUDAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-700/70" />
                </div>

                <div className="hidden sm:block h-7 w-px bg-canvas-border" />

                {/* Search Input */}
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ابحث عن أي شيء ..."
                  aria-label="كلمة البحث"
                  className="h-[46px] flex-1 min-w-0 rounded-xl bg-transparent px-4 text-[14.5px] text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-400"
                />

                {/* Gold Search Submit Button (Left in RTL) */}
                <button
                  type="submit"
                  className="btn-gold inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl px-7 font-display text-[15px] font-extrabold shadow-gold"
                >
                  <span>بحث</span>
                  <Search className="h-4 w-4 stroke-[2.6]" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Floating Tilted Smartphone Mockup + Glass Category Badges (Left corner on desktop, matching reference) */}
        <div
          className="hidden lg:block pointer-events-none absolute left-4 xl:left-8 -bottom-10 z-0"
          aria-hidden="true"
        >
          <div className="relative w-[270px] h-[270px]">
            {/* Tilted Smartphone */}
            <div className="absolute left-0 bottom-0 w-[138px] h-[252px] rounded-[26px] bg-gradient-to-b from-navy-800 to-navy-950 p-[5px] shadow-2xl border border-gold-400/60 -rotate-[14deg]">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-[21px] bg-gradient-to-b from-[#0C2F52] via-[#07223B] to-[#051829] px-3 text-center relative overflow-hidden">
                <div className="absolute top-2 h-1.5 w-11 rounded-full bg-white/15" />
                <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-gold-500/15 blur-xl" />
                <BrandLogo compact className="flex-col-reverse gap-1.5 scale-90" />
                <div className="mt-4 h-1 w-14 rounded-full bg-gold-400/60" />
              </div>
            </div>

            {/* Floating Glass Mini Category Badges */}
            <div className="absolute right-24 top-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/85 backdrop-blur-md shadow-lg border border-white rotate-[6deg]">
              <Car className="h-6 w-6 text-navy-900" />
            </div>
            <div className="absolute right-10 top-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/85 backdrop-blur-md shadow-lg border border-white -rotate-[5deg]">
              <Home className="h-6 w-6 text-gold-600" />
            </div>
            <div className="absolute -right-3 top-11 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/85 backdrop-blur-md shadow-lg border border-white rotate-[10deg]">
              <Briefcase className="h-5 w-5 text-navy-800" />
            </div>
            <div className="absolute right-4 top-28 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/85 backdrop-blur-md shadow-lg border border-white -rotate-[8deg]">
              <Smartphone className="h-5 w-5 text-emeraldBrand-700" />
            </div>

            {/* Gold Parcel Cart Accent */}
            <div className="absolute left-[118px] bottom-8 flex items-end gap-1 -rotate-[6deg]">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 shadow-lg border border-gold-200" />
              <div className="h-14 w-10 rounded-xl bg-gradient-to-br from-amber-300 to-gold-700 shadow-lg border border-gold-200 -mr-3" />
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-gold-400 to-amber-700 shadow-md -mr-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Crisp bottom white wave edge flowing into categories sheet */}
      <svg
        viewBox="0 0 1440 34"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-7 w-full"
        aria-hidden="true"
      >
        <path
          d="M0 14 Q360 34 720 18 T1440 16 L1440 34 L0 34 Z"
          fill="#F4F6F5"
        />
      </svg>
    </section>
  );
};
