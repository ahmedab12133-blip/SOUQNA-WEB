import { DEFAULT_CURRENCY_CODE } from '../lib/currency';
import { parseSupabaseError, redactSecrets } from '../lib/errors';
import {
  supabase,
  SUPABASE_RPCS,
  SUPABASE_TABLES,
  supabaseConfigStatus,
} from '../lib/supabase';
import type {
  AdminSummary,
  ConnectionTestResult,
  Listing,
  ListingDraft,
  ListingStatus,
  MainCategory,
  ProfileDraft,
  SearchFilter,
  SubCategory,
  UserProfile,
  UserRoleRecord,
} from '../types/marketplace';

export const ADS_SELECT = 'id,seller_id,category_id,title,description,price,currency,city,status,created_at';
export const CATEGORIES_SELECT = 'id,name_ar,name_en,slug,parent_id,created_at';
export const PROFILES_SELECT = 'user_id,full_name,phone,preferred_language,created_at';
export const USER_ROLES_SELECT = 'id,user_id,role,created_at';

const UUID_REGEX = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;

export function isValidUuid(value?: string | null): boolean {
  return Boolean(value && UUID_REGEX.test(value.trim()));
}

export function sanitizeFilterTerm(raw: string): string {
  return raw.trim().replace(/[,()*%\\]/g, '').slice(0, 80);
}

interface RawCategoryRow {
  id: string;
  name_ar: string | null;
  name_en: string | null;
  slug: string | null;
  parent_id: string | null;
  created_at: string | null;
}

export function buildCategoriesTree(rows: RawCategoryRow[]): MainCategory[] {
  const mains: MainCategory[] = [];
  const subs: SubCategory[] = [];

  for (const row of rows) {
    if (!row.id) continue;
    const nameAr = (row.name_ar ?? row.name_en ?? '').trim();
    if (!nameAr) continue;
    const slug = (row.slug ?? row.id).trim();

    if (!row.parent_id) {
      mains.push({
        id: row.id,
        name_ar: nameAr,
        name_en: row.name_en,
        slug,
        created_at: row.created_at,
        subCategories: [],
        isFromDatabase: true,
      });
    } else {
      subs.push({
        id: row.id,
        parent_id: row.parent_id,
        name_ar: nameAr,
        name_en: row.name_en,
        slug,
        created_at: row.created_at,
      });
    }
  }

  const byParent = new Map<string, SubCategory[]>();
  for (const sub of subs) {
    const arr = byParent.get(sub.parent_id) ?? [];
    arr.push(sub);
    byParent.set(sub.parent_id, arr);
  }

  return mains.map((main) => ({
    ...main,
    subCategories: byParent.get(main.id) ?? [],
  }));
}

export function resolveCategoryIdsForFilter(
  filter: SearchFilter,
  categories: MainCategory[]
): string[] {
  if (isValidUuid(filter.subCategoryId)) {
    return [filter.subCategoryId!];
  }
  if (isValidUuid(filter.categoryId)) {
    const main = categories.find((c) => c.id === filter.categoryId);
    const childIds = main ? main.subCategories.map((s) => s.id).filter(isValidUuid) : [];
    return Array.from(new Set([filter.categoryId!, ...childIds]));
  }
  return [];
}

function attachCategoryLabels(listings: Listing[], categories: MainCategory[]): Listing[] {
  const metaMap = new Map<
    string,
    { label: string; nameAr: string; nameEn: string | null; slug: string | null }
  >();
  for (const main of categories) {
    metaMap.set(main.id, {
      label: main.name_ar,
      nameAr: main.name_ar,
      nameEn: main.name_en,
      slug: main.slug,
    });
    for (const sub of main.subCategories) {
      metaMap.set(sub.id, {
        label: `${main.name_ar} • ${sub.name_ar}`,
        nameAr: `${sub.name_ar} ${main.name_ar}`.trim(),
        nameEn: [sub.name_en, main.name_en].filter(Boolean).join(' ') || null,
        slug: [sub.slug, main.slug].filter(Boolean).join(' ') || null,
      });
    }
  }
  return listings.map((item) => {
    const meta = item.category_id ? metaMap.get(item.category_id) : undefined;
    return {
      ...item,
      categoryLabel: meta?.label,
      categoryNameAr: meta?.nameAr ?? null,
      categoryNameEn: meta?.nameEn ?? null,
      categorySlug: meta?.slug ?? null,
    };
  });
}

function ensureClient() {
  if (!supabase) {
    const msg =
      supabaseConfigStatus.kind === 'valid'
        ? 'تعذر تهيئة عميل Supabase.'
        : supabaseConfigStatus.reasonAr;
    throw new Error(msg);
  }
  return supabase;
}

export async function fetchCategories(): Promise<MainCategory[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from(SUPABASE_TABLES.CATEGORIES)
    .select(CATEGORIES_SELECT)
    .order('name_ar', { ascending: true })
    .limit(500);

  if (error) {
    throw new Error(parseSupabaseError(error, 'تعذر تحميل الأقسام من Supabase.'));
  }
  return buildCategoriesTree((data ?? []) as RawCategoryRow[]);
}

export async function fetchAds(
  filter: SearchFilter = {},
  categories: MainCategory[] = [],
  options: { includeAllStatuses?: boolean; limit?: number } = {}
): Promise<Listing[]> {
  if (!supabase) return [];
  const limit = options.limit ?? 60;

  let query = supabase
    .from(SUPABASE_TABLES.ADS)
    .select(ADS_SELECT)
    .limit(limit);

  if (!options.includeAllStatuses) {
    query = query.eq('status', 'active');
  }

  const categoryIds = resolveCategoryIdsForFilter(filter, categories);
  if (categoryIds.length === 1) {
    query = query.eq('category_id', categoryIds[0]);
  } else if (categoryIds.length > 1) {
    query = query.in('category_id', categoryIds);
  }

  const safeCity = sanitizeFilterTerm(filter.city ?? '');
  if (safeCity.length > 0) {
    query = query.ilike('city', `%${safeCity}%`);
  }

  if (typeof filter.minPrice === 'number' && !Number.isNaN(filter.minPrice)) {
    query = query.gte('price', filter.minPrice);
  }
  if (typeof filter.maxPrice === 'number' && !Number.isNaN(filter.maxPrice)) {
    query = query.lte('price', filter.maxPrice);
  }

  const safeQuery = sanitizeFilterTerm(filter.query ?? '');
  if (safeQuery.length > 0) {
    query = query.or(`title.ilike.%${safeQuery}%,description.ilike.%${safeQuery}%`);
  }

  switch (filter.sortOrder) {
    case 'price_low':
      query = query.order('price', { ascending: true, nullsFirst: false });
      break;
    case 'price_high':
      query = query.order('price', { ascending: false, nullsFirst: false });
      break;
    default:
      query = query.order('created_at', { ascending: false });
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(parseSupabaseError(error, 'تعذر تحميل الإعلانات من Supabase.'));
  }

  return attachCategoryLabels((data ?? []) as Listing[], categories);
}

export async function fetchAdById(id: string, categories: MainCategory[] = []): Promise<Listing | null> {
  if (!supabase || !isValidUuid(id)) return null;
  const { data, error } = await supabase
    .from(SUPABASE_TABLES.ADS)
    .select(ADS_SELECT)
    .eq('id', id)
    .maybeSingle();

  if (error) {
    throw new Error(parseSupabaseError(error, 'تعذر تحميل تفاصيل الإعلان.'));
  }
  if (!data) return null;
  return attachCategoryLabels([data as Listing], categories)[0] ?? null;
}

export async function fetchAdsByIds(
  ids: string[],
  categories: MainCategory[] = []
): Promise<Listing[]> {
  if (!supabase) return [];
  const validIds = Array.from(new Set(ids.filter(isValidUuid)));
  if (validIds.length === 0) return [];

  const { data, error } = await supabase
    .from(SUPABASE_TABLES.ADS)
    .select(ADS_SELECT)
    .in('id', validIds)
    .eq('status', 'active');

  if (error) {
    throw new Error(parseSupabaseError(error, 'تعذر تحميل الإعلانات المحفوظة في المفضلة.'));
  }

  const orderMap = new Map(validIds.map((id, index) => [id, index]));
  const rows = ((data ?? []) as Listing[]).sort(
    (a, b) => (orderMap.get(a.id) ?? 0) - (orderMap.get(b.id) ?? 0)
  );
  return attachCategoryLabels(rows, categories);
}

export async function fetchUserAds(userId: string, categories: MainCategory[] = []): Promise<Listing[]> {
  const client = ensureClient();
  const { data, error } = await client
    .from(SUPABASE_TABLES.ADS)
    .select(ADS_SELECT)
    .eq('seller_id', userId)
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) {
    throw new Error(parseSupabaseError(error, 'تعذر تحميل إعلاناتك.'));
  }
  return attachCategoryLabels((data ?? []) as Listing[], categories);
}

export async function createAd(
  draft: ListingDraft,
  sellerId: string,
  categories: MainCategory[] = []
): Promise<Listing> {
  const client = ensureClient();
  if (!isValidUuid(draft.category_id)) {
    throw new Error('يرجى اختيار قسم صحيح من قاعدة البيانات.');
  }

  const { data, error } = await client
    .from(SUPABASE_TABLES.ADS)
    .insert({
      seller_id: sellerId,
      category_id: draft.category_id,
      title: draft.title.trim(),
      description: draft.description.trim(),
      price: draft.price,
      currency: draft.currency?.trim() || DEFAULT_CURRENCY_CODE,
      city: draft.city.trim(),
      status: 'pending' as ListingStatus,
    })
    .select(ADS_SELECT)
    .single();

  if (error) {
    throw new Error(parseSupabaseError(error, 'تعذر إضافة الإعلان.'));
  }
  return attachCategoryLabels([data as Listing], categories)[0];
}

export async function updatePendingAd(
  adId: string,
  sellerId: string,
  draft: ListingDraft,
  categories: MainCategory[] = []
): Promise<Listing> {
  const client = ensureClient();
  if (!isValidUuid(draft.category_id)) {
    throw new Error('يرجى اختيار قسم صحيح من قاعدة البيانات.');
  }

  const { data, error } = await client
    .from(SUPABASE_TABLES.ADS)
    .update({
      category_id: draft.category_id,
      title: draft.title.trim(),
      description: draft.description.trim(),
      price: draft.price,
      currency: draft.currency?.trim() || DEFAULT_CURRENCY_CODE,
      city: draft.city.trim(),
    })
    .eq('id', adId)
    .eq('seller_id', sellerId)
    .eq('status', 'pending')
    .select(ADS_SELECT)
    .maybeSingle();

  if (error) {
    throw new Error(parseSupabaseError(error, 'تعذر تعديل الإعلان.'));
  }
  if (!data) {
    throw new Error('لا يمكن تعديل هذا الإعلان (يُسمح للمستخدم بتعديل الإعلانات المعلّقة فقط).');
  }
  return attachCategoryLabels([data as Listing], categories)[0];
}

export async function updateAdStatus(adId: string, status: ListingStatus): Promise<void> {
  const client = ensureClient();
  const { data, error } = await client
    .from(SUPABASE_TABLES.ADS)
    .update({ status })
    .eq('id', adId)
    .select('id');

  if (error) {
    throw new Error(parseSupabaseError(error, 'تعذر تحديث حالة الإعلان.'));
  }
  if (!data || data.length === 0) {
    throw new Error('لم يتم تعديل الإعلان؛ تحقق من صلاحيات RLS.');
  }
}

export function assertDeletedRows(rows: Array<{ id?: string }> | null | undefined): void {
  if (!rows || rows.length === 0) {
    throw new Error('لم يتم حذف الإعلان؛ قد لا يكون موجوداً أو تمنع صلاحيات قاعدة البيانات (RLS) الحذف.');
  }
}

export async function deleteAd(adId: string): Promise<void> {
  const client = ensureClient();
  const { data, error } = await client
    .from(SUPABASE_TABLES.ADS)
    .delete()
    .eq('id', adId)
    .select('id');

  if (error) {
    throw new Error(parseSupabaseError(error, 'تعذر حذف الإعلان.'));
  }
  assertDeletedRows(data as Array<{ id?: string }> | null);
}

export async function checkIsAdmin(): Promise<boolean> {
  if (!supabase) return false;
  const { data, error } = await supabase.rpc(SUPABASE_RPCS.IS_ADMIN);
  if (error) {
    return false;
  }
  return parseBooleanRpc(data);
}

export function parseBooleanRpc(value: unknown): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') return value.trim().toLowerCase() === 'true';
  return false;
}

async function fetchOwnRoles(client: NonNullable<typeof supabase>, userId: string): Promise<string[]> {
  const rolesRes = await client
    .from(SUPABASE_TABLES.USER_ROLES)
    .select(USER_ROLES_SELECT)
    .eq('user_id', userId);
  if (!rolesRes.error && rolesRes.data) {
    return Array.from(new Set((rolesRes.data as UserRoleRecord[]).map((r) => r.role)));
  }
  return [];
}

export async function fetchUserProfile(userId: string, fallbackEmail: string, meta?: Record<string, unknown>): Promise<UserProfile> {
  const client = ensureClient();
  const isAdmin = await checkIsAdmin();
  const roles = await fetchOwnRoles(client, userId);

  const profileRes = await client
    .from(SUPABASE_TABLES.PROFILES)
    .select(PROFILES_SELECT)
    .eq('user_id', userId)
    .maybeSingle();

  const metaName =
    (typeof meta?.full_name === 'string' && meta.full_name) ||
    (typeof meta?.name === 'string' && meta.name) ||
    '';
  const metaPhone = typeof meta?.phone === 'string' ? meta.phone : null;
  const metaLang = typeof meta?.preferred_language === 'string' ? meta.preferred_language : 'ar';

  if (!profileRes.error && profileRes.data) {
    const row = profileRes.data as Record<string, unknown>;
    return {
      user_id: String(row.user_id ?? userId),
      email: fallbackEmail,
      full_name: String(row.full_name ?? (metaName || fallbackEmail.split('@')[0] || 'مستخدم')),
      phone: row.phone ? String(row.phone) : metaPhone,
      preferred_language: row.preferred_language ? String(row.preferred_language) : metaLang,
      created_at: row.created_at ? String(row.created_at) : null,
      isAdmin,
      roles,
    };
  }

  return {
    user_id: userId,
    email: fallbackEmail,
    full_name: metaName || fallbackEmail.split('@')[0] || 'مستخدم',
    phone: metaPhone,
    preferred_language: metaLang,
    created_at: null,
    isAdmin,
    roles,
  };
}

export async function saveUserProfile(userId: string, email: string, draft: ProfileDraft): Promise<UserProfile> {
  const client = ensureClient();
  const payload = {
    full_name: draft.full_name.trim(),
    phone: draft.phone.trim() || null,
    preferred_language: draft.preferred_language || 'ar',
  };

  const patchRes = await client
    .from(SUPABASE_TABLES.PROFILES)
    .update(payload)
    .eq('user_id', userId)
    .select(PROFILES_SELECT)
    .maybeSingle();

  if (patchRes.error) {
    throw new Error(parseSupabaseError(patchRes.error, 'تعذر حفظ الملف الشخصي.'));
  }

  let savedRow = patchRes.data;
  if (!savedRow) {
    const insertRes = await client
      .from(SUPABASE_TABLES.PROFILES)
      .insert({ user_id: userId, ...payload })
      .select(PROFILES_SELECT)
      .single();

    if (insertRes.error) {
      throw new Error(parseSupabaseError(insertRes.error, 'تعذر إنشاء الملف الشخصي.'));
    }
    savedRow = insertRes.data;
  }

  const isAdmin = await checkIsAdmin();
  const roles = await fetchOwnRoles(client, userId);
  return {
    user_id: savedRow.user_id,
    email,
    full_name: savedRow.full_name,
    phone: savedRow.phone,
    preferred_language: savedRow.preferred_language,
    created_at: savedRow.created_at,
    isAdmin,
    roles,
  };
}

export async function fetchAdminDashboard(categories: MainCategory[] = []): Promise<{
  summary: AdminSummary;
  ads: Listing[];
  users: UserProfile[];
}> {
  const client = ensureClient();
  const isAdmin = await checkIsAdmin();
  if (!isAdmin) {
    throw new Error('غير مصرح لك بالوصول إلى لوحة الإدارة (is_admin = false).');
  }

  const ads = await fetchAds({}, categories, { includeAllStatuses: true, limit: 200 });

  const rolesByUser = new Map<string, string[]>();
  const rolesRes = await client
    .from(SUPABASE_TABLES.USER_ROLES)
    .select(USER_ROLES_SELECT)
    .limit(500);

  if (!rolesRes.error && rolesRes.data) {
    for (const rec of rolesRes.data as UserRoleRecord[]) {
      const list = rolesByUser.get(rec.user_id) ?? [];
      list.push(rec.role);
      rolesByUser.set(rec.user_id, list);
    }
  }

  const users: UserProfile[] = [];
  const profilesRes = await client
    .from(SUPABASE_TABLES.PROFILES)
    .select(PROFILES_SELECT)
    .order('created_at', { ascending: false })
    .limit(200);

  if (!profilesRes.error && profilesRes.data) {
    for (const row of profilesRes.data as Array<Record<string, unknown>>) {
      const uid = String(row.user_id ?? '');
      if (!uid) continue;
      const uRoles = Array.from(new Set(rolesByUser.get(uid) ?? []));
      users.push({
        user_id: uid,
        email: '',
        full_name: String(row.full_name ?? 'مستخدم'),
        phone: row.phone ? String(row.phone) : null,
        preferred_language: String(row.preferred_language ?? 'ar'),
        created_at: row.created_at ? String(row.created_at) : null,
        isAdmin: uRoles.some((r) => r.toLowerCase() === 'admin'),
        roles: uRoles,
      });
    }
  }

  return {
    summary: {
      totalAds: ads.length,
      activeAds: ads.filter((a) => a.status === 'active').length,
      pendingAds: ads.filter((a) => a.status === 'pending').length,
      totalUsers: Math.max(users.length, rolesByUser.size),
    },
    ads,
    users,
  };
}

export async function testCategoriesConnection(): Promise<ConnectionTestResult> {
  if (supabaseConfigStatus.kind !== 'valid' || !supabase) {
    return {
      status: 'config_error',
      reasonAr:
        supabaseConfigStatus.kind === 'valid'
          ? 'تعذر تهيئة عميل Supabase.'
          : supabaseConfigStatus.reasonAr,
    };
  }

  const start = performance.now();
  try {
    const { data, error, status } = await supabase
      .from(SUPABASE_TABLES.CATEGORIES)
      .select('id,name_ar')
      .limit(1);

    const latencyMs = Math.max(0, Math.round(performance.now() - start));

    if (error) {
      const safeErr = redactSecrets(error.message ?? '', [supabaseConfigStatus.anonKey]);
      const isPerm = status === 401 || status === 403 || error.code === '42501';
      if (isPerm) {
        return {
          status: 'permission_error',
          httpCode: status || 403,
          reasonAr: `خطأ في الصلاحيات (HTTP ${status || 403}) عند قراءة جدول categories: ${safeErr}`,
        };
      }
      return {
        status: 'network_failure',
        httpCode: status || null,
        reasonAr: `فشل الاتصال بقاعدة البيانات (HTTP ${status || '—'}): ${safeErr}`,
      };
    }

    const rows = (data ?? []) as Array<{ id: string; name_ar: string | null }>;
    return {
      status: 'success',
      httpCode: status || 200,
      rowCount: rows.length,
      sampleNameAr: rows[0]?.name_ar ?? null,
      latencyMs,
    };
  } catch {
    return {
      status: 'network_failure',
      httpCode: null,
      reasonAr: 'فشل الاتصال بالخادم. تحقق من الإنترنت وصحة رابط Supabase.',
    };
  }
}
