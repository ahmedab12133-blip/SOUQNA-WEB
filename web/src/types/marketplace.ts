export interface SubCategory {
  id: string;
  parent_id: string;
  name_ar: string;
  name_en: string | null;
  slug: string;
  created_at: string | null;
}

export interface MainCategory {
  id: string;
  name_ar: string;
  name_en: string | null;
  slug: string;
  created_at: string | null;
  subCategories: SubCategory[];
  isFromDatabase: boolean;
}

export type ListingStatus = 'pending' | 'active' | 'sold' | 'hidden' | 'rejected';

export const LISTING_STATUS_LABELS: Record<ListingStatus, string> = {
  pending: 'قيد المراجعة',
  active: 'نشط',
  sold: 'تم البيع',
  hidden: 'مخفي',
  rejected: 'مرفوض',
};

/**
 * Mirrors the exact real Supabase `public.ads` table:
 * id, seller_id, category_id, title, description, price, currency (SDG), city, status, created_at
 */
export interface Listing {
  id: string;
  seller_id: string | null;
  category_id: string | null;
  title: string;
  description: string;
  price: number | null;
  currency: string;
  city: string;
  status: ListingStatus;
  created_at: string | null;
  categoryLabel?: string;
  categoryNameAr?: string | null;
  categoryNameEn?: string | null;
  categorySlug?: string | null;
}

export interface ListingDraft {
  category_id: string;
  title: string;
  description: string;
  price: number;
  currency?: string;
  city: string;
}

/**
 * Mirrors the exact real Supabase `public.profiles` table:
 * user_id, full_name, phone, preferred_language, created_at
 */
export interface UserProfile {
  user_id: string;
  email: string;
  full_name: string;
  phone: string | null;
  preferred_language: string;
  created_at: string | null;
  isAdmin: boolean;
  roles: string[];
}

export interface ProfileDraft {
  full_name: string;
  phone: string;
  preferred_language: string;
}

export interface UserRoleRecord {
  id: string;
  user_id: string;
  role: string;
  created_at: string | null;
}

export type SortOrder = 'newest' | 'price_low' | 'price_high';

export interface SearchFilter {
  query?: string;
  categoryId?: string;
  subCategoryId?: string;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  sortOrder?: SortOrder;
}

export interface AdminSummary {
  totalAds: number;
  activeAds: number;
  pendingAds: number;
  totalUsers: number;
}

export type ConnectionTestResult =
  | { status: 'idle' }
  | { status: 'testing' }
  | { status: 'success'; httpCode: number; rowCount: number; sampleNameAr: string | null; latencyMs: number }
  | { status: 'config_error'; reasonAr: string }
  | { status: 'permission_error'; httpCode: number; reasonAr: string }
  | { status: 'network_failure'; httpCode: number | null; reasonAr: string };
