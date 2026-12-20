import type { MainCategory } from '../types/marketplace';

export type CategoryVisualKey =
  | 'real_estate'
  | 'cars'
  | 'mobiles'
  | 'electronics'
  | 'furniture'
  | 'fashion'
  | 'beauty'
  | 'sports'
  | 'tools'
  | 'baby'
  | 'pets'
  | 'agriculture'
  | 'industry'
  | 'travel'
  | 'books'
  | 'food'
  | 'services'
  | 'other';

export interface CategoryVisualPreset {
  key: CategoryVisualKey;
  labelAr: string;
  keywords: string[];
  accentBg: string;
  accentGradient: string;
  badgeColor: string;
}

/**
 * Exact 18 main category order matching the approved SOUQNA visual reference.
 * Row 1 (right to left in RTL): real_estate -> tools
 * Row 2 (right to left in RTL): baby -> other
 */
export const REFERENCE_CATEGORY_PRESETS: CategoryVisualPreset[] = [
  {
    key: 'real_estate',
    labelAr: 'العقارات',
    keywords: ['عقار', 'real estate', 'property', 'housing', 'منازل', 'أراضي', 'شقق'],
    accentBg: 'from-[#E9F1EA] via-[#F7EFE1] to-[#E2ECE5]',
    accentGradient: 'from-[#0E6B47] to-[#1D5446]',
    badgeColor: '#B45309',
  },
  {
    key: 'cars',
    labelAr: 'السيارات',
    keywords: ['سيار', 'مركب', 'car', 'vehicle', 'auto', 'دراج', 'motor'],
    accentBg: 'from-[#E6ECF3] via-[#F1F5F9] to-[#DCE5EE]',
    accentGradient: 'from-[#0B2E4E] to-[#1E4F7A]',
    badgeColor: '#0B2E4E',
  },
  {
    key: 'mobiles',
    labelAr: 'الموبايلات',
    keywords: ['موبايل', 'هاتف', 'جوال', 'phone', 'mobile', 'tablet', 'تابلت'],
    accentBg: 'from-[#E7EEFA] via-[#F3F5FD] to-[#DDE6F5]',
    accentGradient: 'from-[#1B3A6B] to-[#3B6DB5]',
    badgeColor: '#1D4ED8',
  },
  {
    key: 'electronics',
    labelAr: 'الإلكترونيات',
    keywords: ['إلكترون', 'الكترون', 'electronic', 'laptop', 'كمبيوتر', 'حاسوب', 'تلفاز', 'أجهز'],
    accentBg: 'from-[#E9EDF1] via-[#F5F7F9] to-[#DFE6EC]',
    accentGradient: 'from-[#1E293B] to-[#475569]',
    badgeColor: '#334155',
  },
  {
    key: 'furniture',
    labelAr: 'الأثاث المنزلي',
    keywords: ['أثاث', 'اثاث', 'منزل', 'ديكور', 'furniture', 'home', 'sofa', 'مطبخ'],
    accentBg: 'from-[#F9F0DF] via-[#FBF7EF] to-[#F2E3C6]',
    accentGradient: 'from-[#8F5B15] to-[#C8922E]',
    badgeColor: '#B45309',
  },
  {
    key: 'fashion',
    labelAr: 'الملابس والأزياء',
    keywords: ['ملابس', 'أزياء', 'ازياء', 'fashion', 'clothing', 'apparel', 'أحذية', 'ساعات'],
    accentBg: 'from-[#E5EFFB] via-[#F4F8FD] to-[#D8E7F8]',
    accentGradient: 'from-[#1E40AF] to-[#3B82F6]',
    badgeColor: '#1E40AF',
  },
  {
    key: 'beauty',
    labelAr: 'الجمال والعناية',
    keywords: ['جمال', 'عناية', 'تجميل', 'عطور', 'beauty', 'care', 'cosmetic', 'perfume'],
    accentBg: 'from-[#F8E9F1] via-[#FDF4F8] to-[#F1DDE8]',
    accentGradient: 'from-[#9D174D] to-[#DB2777]',
    badgeColor: '#BE185D',
  },
  {
    key: 'sports',
    labelAr: 'الرياضة واللياقة',
    keywords: ['رياض', 'لياق', 'sport', 'fitness', 'gym'],
    accentBg: 'from-[#EFECE8] via-[#FAF7F4] to-[#E5DFD8]',
    accentGradient: 'from-[#7C2D12] to-[#C2410C]',
    badgeColor: '#C2410C',
  },
  {
    key: 'tools',
    labelAr: 'العدد والأدوات',
    keywords: ['عدد', 'أدوات', 'ادوات', 'معدات بناء', 'tool', 'hardware', 'ورشة'],
    accentBg: 'from-[#FBF2DC] via-[#FEFAF0] to-[#F5E4BC]',
    accentGradient: 'from-[#92400E] to-[#D97706]',
    badgeColor: '#A16207',
  },
  {
    key: 'baby',
    labelAr: 'مستلزمات الأطفال',
    keywords: ['أطفال', 'اطفال', 'طفل', 'رضع', 'baby', 'kids', 'child', 'ألعاب'],
    accentBg: 'from-[#E6F0FD] via-[#F2F7FE] to-[#D9E8FC]',
    accentGradient: 'from-[#1D4ED8] to-[#60A5FA]',
    badgeColor: '#2563EB',
  },
  {
    key: 'pets',
    labelAr: 'الحيوانات الأليفة',
    keywords: ['حيوان', 'أليف', 'اليف', 'pet', 'animal', 'طيور', 'ماشية'],
    accentBg: 'from-[#FDF2DF] via-[#FFF9EE] to-[#F8E5C2]',
    accentGradient: 'from-[#B45309] to-[#E59D2C]',
    badgeColor: '#D97706',
  },
  {
    key: 'agriculture',
    labelAr: 'الزراعة والمعدات',
    keywords: ['زراع', 'جرار', 'محصول', 'agri', 'farm', 'tractor'],
    accentBg: 'from-[#E4F3E8] via-[#F3FAF5] to-[#D5ECDB]',
    accentGradient: 'from-[#0E6B47] to-[#239B56]',
    badgeColor: '#15803D',
  },
  {
    key: 'industry',
    labelAr: 'الصناعة والتجارة',
    keywords: ['صناع', 'تجار', 'شركات', 'مصنع', 'industry', 'business', 'trade', 'wholesale'],
    accentBg: 'from-[#E8EDF3] via-[#F4F7FA] to-[#DCE4EC]',
    accentGradient: 'from-[#0F2C4C] to-[#335D82]',
    badgeColor: '#334155',
  },
  {
    key: 'travel',
    labelAr: 'السفر والرحلات',
    keywords: ['سفر', 'رحل', 'سياح', 'فنادق', 'travel', 'trip', 'tourism', 'حجز'],
    accentBg: 'from-[#F9ECE4] via-[#FDF5F0] to-[#F2DDD0]',
    accentGradient: 'from-[#9A3412] to-[#D95B2B]',
    badgeColor: '#C2410C',
  },
  {
    key: 'books',
    labelAr: 'الكتب والتعليم',
    keywords: ['كتب', 'تعليم', 'تدريب', 'دورات', 'book', 'education', 'course', 'قرطاسية'],
    accentBg: 'from-[#E6F1EC] via-[#F4F9F6] to-[#D9EAE2]',
    accentGradient: 'from-[#0F6B54] to-[#2C8E75]',
    badgeColor: '#0F6B54',
  },
  {
    key: 'food',
    labelAr: 'المواد الغذائية',
    keywords: ['غذائ', 'أغذي', 'اغذي', 'طعام', 'مأكول', 'food', 'grocery', 'مطبخ', 'تموين'],
    accentBg: 'from-[#F4F0E4] via-[#FBF9F2] to-[#EAE3CF]',
    accentGradient: 'from-[#4D7C0F] to-[#84A91B]',
    badgeColor: '#65A30D',
  },
  {
    key: 'services',
    labelAr: 'الخدمات',
    keywords: ['خدم', 'صيانة', 'وظائف', 'عمل', 'service', 'job', 'maintenance', 'نقل'],
    accentBg: 'from-[#E6EEF6] via-[#F3F7FB] to-[#D9E5F1]',
    accentGradient: 'from-[#0B3C63] to-[#256D9E]',
    badgeColor: '#0369A1',
  },
  {
    key: 'other',
    labelAr: 'أخرى',
    keywords: ['أخرى', 'اخرى', 'متنوع', 'other', 'misc', 'عام'],
    accentBg: 'from-[#E8EDF2] via-[#F5F7FA] to-[#DFE6EE]',
    accentGradient: 'from-[#0B2E4E] to-[#3B6285]',
    badgeColor: '#0B2E4E',
  },
];

export function resolveCategoryVisual(nameAr?: string | null, nameEn?: string | null, slug?: string | null): CategoryVisualPreset {
  const haystack = `${nameAr ?? ''} ${nameEn ?? ''} ${slug ?? ''}`.toLowerCase();
  for (const preset of REFERENCE_CATEGORY_PRESETS) {
    if (preset.keywords.some((kw) => haystack.includes(kw.toLowerCase()))) {
      return preset;
    }
  }
  return REFERENCE_CATEGORY_PRESETS[REFERENCE_CATEGORY_PRESETS.length - 1];
}

export interface DisplayCategorySlot {
  preset: CategoryVisualPreset;
  dbCategory: MainCategory | null;
}

/**
 * Aligns live Supabase main categories to the exact 18-slot reference visual order
 * when connected, while keeping any unmatched live categories appended cleanly.
 */
export function buildOrderedCategorySlots(dbCategories: MainCategory[]): DisplayCategorySlot[] {
  if (dbCategories.length === 0) {
    return REFERENCE_CATEGORY_PRESETS.map((preset) => ({ preset, dbCategory: null }));
  }

  const usedIds = new Set<string>();
  const slots: DisplayCategorySlot[] = [];

  for (const preset of REFERENCE_CATEGORY_PRESETS) {
    const match = dbCategories.find((cat) => {
      if (usedIds.has(cat.id)) return false;
      const hay = `${cat.name_ar} ${cat.name_en ?? ''} ${cat.slug}`.toLowerCase();
      return preset.keywords.some((kw) => hay.includes(kw.toLowerCase()));
    });
    if (match) {
      usedIds.add(match.id);
      slots.push({ preset, dbCategory: match });
    }
  }

  // Append any remaining live DB categories so ZERO real categories are ever hidden
  for (const cat of dbCategories) {
    if (!usedIds.has(cat.id)) {
      usedIds.add(cat.id);
      slots.push({
        preset: resolveCategoryVisual(cat.name_ar, cat.name_en, cat.slug),
        dbCategory: cat,
      });
    }
  }

  return slots;
}
