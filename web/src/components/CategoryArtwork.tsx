import React from 'react';
import type { CategoryVisualKey } from '../data/categoryIcons';

interface CategoryArtworkProps {
  visualKey: CategoryVisualKey;
  className?: string;
}

/**
 * Custom crisp illustrated SVG icons matching the 18 main categories
 * in the approved SOUQNA visual reference (rich warm colors, tactile depth).
 */
export const CategoryArtwork: React.FC<CategoryArtworkProps> = ({ visualKey, className = 'h-12 w-12' }) => {
  switch (visualKey) {
    case 'real_estate':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="54" rx="22" ry="4.5" fill="#DCE5DD" />
          <path d="M13 30L32 14L51 30V51C51 52.6569 49.6569 54 48 54H16C14.3431 54 13 52.6569 13 51V30Z" fill="#F5E6C8" />
          <path d="M40 16H46V27L40 22V16Z" fill="#B85D3B" />
          <path d="M8 31L32 11L56 31L52.5 34.5L32 17.5L11.5 34.5L8 31Z" fill="#C9592E" />
          <rect x="26" y="37" width="12" height="17" rx="2" fill="#8D4B28" />
          <circle cx="35" cy="46" r="1.4" fill="#F5D782" />
          <rect x="17" y="35" width="6.5" height="6.5" rx="1" fill="#7FB5D8" stroke="#FFFFFF" strokeWidth="1.2" />
          <rect x="40.5" y="35" width="6.5" height="6.5" rx="1" fill="#7FB5D8" stroke="#FFFFFF" strokeWidth="1.2" />
          <rect x="28.5" y="25" width="7" height="6.5" rx="1" fill="#7FB5D8" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
      );
    case 'cars':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="49" rx="25" ry="4.5" fill="#CBD5E1" />
          <path d="M10 34C10 31.2 12 29 14.8 28.6L21 20.5C22.4 18.8 24.5 18 26.7 18H39C41.8 18 44.3 19.3 46 21.5L51.5 28.5C54.6 29.3 56.5 31.8 56.5 35V42.5C56.5 44.4 54.9 46 53 46H11.5C9.6 46 8 44.4 8 42.5V36C8 35.1 8.9 34.4 10 34Z" fill="#9AA5B4" />
          <path d="M18.5 28.5L23.2 21.6C24.2 20.3 25.7 19.6 27.3 19.6H38.5C40.5 19.6 42.4 20.5 43.7 22.1L48.5 28.5H18.5Z" fill="#1F2D3D" />
          <path d="M33 19.6V28.5" stroke="#9AA5B4" strokeWidth="2.2" />
          <path d="M10 33H55.5V41C55.5 42.6 54.2 44 52.5 44H11.5C9.8 44 8.5 42.6 8.5 41V34.5C8.5 33.6 9.2 33 10 33Z" fill="#B8C2CE" />
          <rect x="8.5" y="34" width="6.5" height="3.8" rx="1.6" fill="#FFF7D6" />
          <rect x="51" y="34" width="4.5" height="3.6" rx="1.4" fill="#DC4C46" />
          <circle cx="20" cy="44" r="6.5" fill="#1E293B" />
          <circle cx="20" cy="44" r="3" fill="#CBD5E1" />
          <circle cx="46" cy="44" r="6.5" fill="#1E293B" />
          <circle cx="46" cy="44" r="3" fill="#CBD5E1" />
        </svg>
      );
    case 'mobiles':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="54" rx="13" ry="3.5" fill="#CBD5E1" />
          <rect x="19" y="8" width="26" height="46" rx="5.5" fill="#10253F" />
          <rect x="21.5" y="10.5" width="21" height="41" rx="3.8" fill="url(#phoneGrad)" />
          <defs>
            <linearGradient id="phoneGrad" x1="21" y1="10" x2="43" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9ED4FA" />
              <stop offset="50%" stopColor="#4A90D9" />
              <stop offset="100%" stopColor="#1D4B8C" />
            </linearGradient>
          </defs>
          <rect x="27" y="12" width="10" height="2.4" rx="1.2" fill="#0A192F" />
          <rect x="28" y="47.5" width="8" height="1.6" rx="0.8" fill="#E2E8F0" fillOpacity="0.85" />
          <path d="M21.5 34L42.5 22V48C42.5 50 41 51.5 39 51.5H25C23 51.5 21.5 50 21.5 48V34Z" fill="#FFFFFF" fillOpacity="0.16" />
        </svg>
      );
    case 'electronics':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="49" rx="26" ry="4" fill="#CBD5E1" />
          <rect x="12" y="15" width="40" height="26" rx="3" fill="#1E293B" />
          <rect x="15" y="18" width="34" height="20" rx="1.4" fill="url(#laptopScreen)" />
          <defs>
            <linearGradient id="laptopScreen" x1="15" y1="18" x2="49" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <path d="M15 34L49 20V38H15V34Z" fill="#94A3B8" fillOpacity="0.22" />
          <path d="M6 42.5C6 41.7 6.7 41 7.5 41H56.5C57.3 41 58 41.7 58 42.5V43.5C58 46 56 48 53.5 48H10.5C8 48 6 46 6 43.5V42.5Z" fill="#94A3B8" />
          <rect x="26" y="42.5" width="12" height="2" rx="1" fill="#475569" />
        </svg>
      );
    case 'furniture':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="52" rx="20" ry="4" fill="#E2D7C3" />
          <rect x="18" y="44" width="4" height="8" rx="1.5" fill="#7A4919" />
          <rect x="42" y="44" width="4" height="8" rx="1.5" fill="#7A4919" />
          <rect x="16" y="14" width="32" height="24" rx="8" fill="#E4A33A" />
          <rect x="11" y="27" width="11" height="19" rx="5" fill="#C9831E" />
          <rect x="42" y="27" width="11" height="19" rx="5" fill="#C9831E" />
          <rect x="15" y="34" width="34" height="12" rx="4" fill="#F0B74B" />
          <path d="M22 25C22 21.5 25 19 32 19C39 19 42 21.5 42 25" stroke="#FCE3A1" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
        </svg>
      );
    case 'fashion':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="54" rx="16" ry="3.5" fill="#CBD5E1" />
          <path d="M23 13L11 19L15 30L21 27V50C21 51.7 22.3 53 24 53H40C41.7 53 43 51.7 43 50V27L49 30L53 19L41 13L37 16C34 18.2 30 18.2 27 16L23 13Z" fill="#2563EB" />
          <path d="M24 13C26.5 18.5 37.5 18.5 40 13" stroke="#1E3A8A" strokeWidth="2.4" fill="#1D4ED8" />
          <path d="M21 27L22 51M43 27L42 51" stroke="#60A5FA" strokeWidth="1.2" strokeOpacity="0.5" />
          <rect x="27" y="28" width="10" height="8" rx="2" fill="#3B82F6" fillOpacity="0.4" />
        </svg>
      );
    case 'beauty':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="53" rx="20" ry="3.8" fill="#E8D8E2" />
          {/* Left Pink Bottle */}
          <rect x="14" y="25" width="17" height="27" rx="5" fill="#D96B9C" />
          <rect x="19" y="19" width="7" height="6" rx="1.5" fill="#F1D487" />
          <rect x="17" y="14" width="11" height="6" rx="2" fill="#B87E1B" />
          <rect x="17" y="31" width="11" height="12" rx="2.5" fill="#FCE7F3" fillOpacity="0.85" />
          {/* Right Purple Bottle */}
          <rect x="34" y="29" width="16" height="23" rx="6" fill="#9D4EDD" />
          <rect x="38.5" y="23" width="7" height="6" rx="1.5" fill="#E2E8F0" />
          <circle cx="42" cy="20" r="3.5" fill="#C77DFF" />
          <rect x="37" y="35" width="10" height="10" rx="2.5" fill="#F3E8FF" fillOpacity="0.75" />
        </svg>
      );
    case 'sports':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="53" rx="18" ry="3.8" fill="#CBD5E1" />
          <circle cx="32" cy="31" r="20" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
          <polygon points="32,21 40,27 37,37 27,37 24,27" fill="#1E293B" />
          <path d="M32 21V11.5M40 27L49.5 23.5M37 37L43 47.5M27 37L21 47.5M24 27L14.5 23.5" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M24 12.5L32 16.5L40 12.5" fill="#1E293B" />
          <path d="M12.5 27L16.5 34L14.5 41" fill="#1E293B" />
          <path d="M51.5 27L47.5 34L49.5 41" fill="#1E293B" />
          <path d="M22 48L32 45L42 48" fill="#1E293B" />
          <path d="M19 20C21.5 16.5 26 14 31 14" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
        </svg>
      );
    case 'tools':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="53" rx="20" ry="3.8" fill="#DCE1E7" />
          <rect x="44" y="21.5" width="12" height="3.2" rx="1.2" fill="#64748B" />
          <rect x="38" y="18" width="7" height="10" rx="2" fill="#334155" />
          <path d="M15 20C15 17.8 16.8 16 19 16H38V30H22L18 47H27L31 30H21V30C17.7 30 15 27.3 15 24V20Z" fill="#E5A92A" />
          <rect x="13" y="45" width="18" height="7" rx="2.5" fill="#1E293B" />
          <rect x="17" y="19.5" width="14" height="3.5" rx="1.5" fill="#1E293B" fillOpacity="0.7" />
          <circle cx="24.5" cy="34" r="2.2" fill="#DC2626" />
        </svg>
      );
    case 'baby':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="54" rx="18" ry="3.5" fill="#D5E3F5" />
          <path d="M14 22H19L24 39H43L47 26H31" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 26C22 17.5 29 12 37.5 12C43 12 47 16 48 22H22Z" fill="#3B82F6" />
          <path d="M20 26H48L44 38H24L20 26Z" fill="#60A5FA" />
          <circle cx="24" cy="46" r="5" fill="#1E293B" />
          <circle cx="24" cy="46" r="2" fill="#93C5FD" />
          <circle cx="43" cy="46" r="5" fill="#1E293B" />
          <circle cx="43" cy="46" r="2" fill="#93C5FD" />
        </svg>
      );
    case 'pets':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="53" rx="18" ry="3.5" fill="#EFE2CB" />
          <ellipse cx="17" cy="24" rx="5.5" ry="7" transform="rotate(-18 17 24)" fill="#E59B23" />
          <ellipse cx="27" cy="17" rx="5.2" ry="7" transform="rotate(-6 27 17)" fill="#E59B23" />
          <ellipse cx="38" cy="17" rx="5.2" ry="7" transform="rotate(6 38 17)" fill="#E59B23" />
          <ellipse cx="47" cy="24" rx="5.5" ry="7" transform="rotate(18 47 24)" fill="#E59B23" />
          <path d="M32 28C24.5 28 19 34 19 41C19 46.5 23.5 50 28.5 49.5C30.8 49.2 31.4 48.5 32 48.5C32.6 48.5 33.2 49.2 35.5 49.5C40.5 50 45 46.5 45 41C45 34 39.5 28 32 28Z" fill="#F1AD35" />
          <ellipse cx="29" cy="36" rx="5" ry="3" fill="#FDE6B3" fillOpacity="0.4" />
        </svg>
      );
    case 'agriculture':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="52" rx="23" ry="4" fill="#D4E8D9" />
          <rect x="38" y="16" width="3.5" height="12" rx="1.5" fill="#1E293B" />
          <path d="M16 19H31V35H16V19Z" fill="#15803D" />
          <rect x="19" y="22" width="9" height="8" rx="1.2" fill="#BAE6FD" />
          <path d="M31 27H49C51.2 27 53 28.8 53 31V41H31V27Z" fill="#16A34A" />
          <rect x="14" y="17" width="19" height="3.2" rx="1.5" fill="#14532D" />
          <circle cx="22" cy="41" r="10.5" fill="#1E293B" />
          <circle cx="22" cy="41" r="5" fill="#F5B041" />
          <circle cx="47" cy="44" r="6.8" fill="#1E293B" />
          <circle cx="47" cy="44" r="3" fill="#F5B041" />
        </svg>
      );
    case 'industry':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="53" rx="23" ry="3.8" fill="#D4DCE5" />
          <circle cx="45" cy="14" r="3.5" fill="#CBD5E1" />
          <circle cx="50" cy="10" r="2.8" fill="#E2E8F0" />
          <path d="M41 18H49V34H41V18Z" fill="#64748B" />
          <path d="M11 33L22 25V33L33 25V33H53V51C53 52.1 52.1 53 51 53H13C11.9 53 11 52.1 11 51V33Z" fill="#94A3B8" />
          <rect x="17" y="39" width="6" height="6" rx="1" fill="#1E3A5F" />
          <rect x="27" y="39" width="6" height="6" rx="1" fill="#1E3A5F" />
          <rect x="37" y="39" width="6" height="6" rx="1" fill="#1E3A5F" />
          <rect x="47" y="39" width="3" height="14" rx="1" fill="#475569" />
          <path d="M11 33L22 25V33L33 25V33H53" stroke="#475569" strokeWidth="1.5" />
        </svg>
      );
    case 'travel':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="54" rx="19" ry="3.5" fill="#EAD9CF" />
          <path d="M24 19V14C24 12.3 25.3 11 27 11H37C38.7 11 40 12.3 40 14V19" stroke="#7C2D12" strokeWidth="4" strokeLinecap="round" />
          <rect x="13" y="19" width="38" height="32" rx="6" fill="#C45324" />
          <rect x="20" y="19" width="5" height="32" fill="#9A3412" />
          <rect x="39" y="19" width="5" height="32" fill="#9A3412" />
          <rect x="29" y="25" width="6" height="4" rx="1" fill="#F1D487" />
          <rect x="16" y="49" width="5" height="4" rx="1.5" fill="#334155" />
          <rect x="43" y="49" width="5" height="4" rx="1.5" fill="#334155" />
        </svg>
      );
    case 'books':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="53" rx="21" ry="3.8" fill="#D5E3DC" />
          {/* Bottom blue book */}
          <path d="M12 41L32 34L52 41L32 49L12 41Z" fill="#1D4ED8" />
          <path d="M12 41V46L32 54V49L12 41Z" fill="#1E3A8A" />
          <path d="M52 41V46L32 54V49L52 41Z" fill="#F5F3EE" />
          {/* Middle orange book */}
          <path d="M14 31L32 24L50 31L32 39L14 31Z" fill="#EA580C" />
          <path d="M14 31V36L32 44V39L14 31Z" fill="#B45309" />
          <path d="M50 31V36L32 44V39L50 31Z" fill="#F5F3EE" />
          {/* Top green book */}
          <path d="M16 21L32 14L48 21L32 28L16 21Z" fill="#0E6B47" />
          <path d="M16 21V26L32 33V28L16 21Z" fill="#084730" />
          <path d="M48 21V26L32 33V28L48 21Z" fill="#FAF8F5" />
        </svg>
      );
    case 'food':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="54" rx="19" ry="3.5" fill="#E3DFCE" />
          <path d="M19 30C19 19 25 13 32 13C39 13 45 19 45 30" stroke="#9A6B2F" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="24" cy="27" r="6" fill="#DC2626" />
          <circle cx="33" cy="24" r="6.5" fill="#65A30D" />
          <circle cx="41" cy="28" r="5.5" fill="#F59E0B" />
          <path d="M13 30H51L46 50C45.5 51.8 43.9 53 42 53H22C20.1 53 18.5 51.8 18 50L13 30Z" fill="#C98C3E" />
          <path d="M15 36H49M17 43H47" stroke="#9A6B2F" strokeWidth="2" />
          <path d="M23 30L25 53M32 30V53M41 30L39 53" stroke="#9A6B2F" strokeWidth="1.8" />
        </svg>
      );
    case 'services':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="53" rx="19" ry="3.5" fill="#D5E0EB" />
          <circle cx="32" cy="31" r="14" stroke="#1D5D9B" strokeWidth="6" strokeDasharray="7 5" />
          <circle cx="32" cy="31" r="11" fill="#2563EB" />
          <circle cx="32" cy="31" r="5" fill="#F4F7FA" />
          <path d="M21 43L43 21" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="44" cy="20" r="4.8" fill="#64748B" />
          <circle cx="44" cy="20" r="2.2" fill="#F4F7FA" />
        </svg>
      );
    case 'other':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="52" rx="16" ry="3.2" fill="#D8E0E8" />
          <circle cx="24" cy="23" r="6.8" fill="#0B2E4E" />
          <circle cx="40" cy="23" r="6.8" fill="#6D94B8" />
          <circle cx="24" cy="39" r="6.8" fill="#C89B3C" />
          <circle cx="40" cy="39" r="6.8" fill="#0B2E4E" />
        </svg>
      );
  }
};
