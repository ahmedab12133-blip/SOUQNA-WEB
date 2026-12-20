import { describe, expect, it } from 'vitest';
import { formatCompactPrice, formatPrice } from '../lib/currency';
import { parseSupabaseError, redactSecrets } from '../lib/errors';
import { evaluateSupabaseConfig, isSecretKey, normalizeSupabaseUrl } from '../lib/supabase';
import {
  buildOrderedCategorySlots,
  REFERENCE_CATEGORY_PRESETS,
  resolveCategoryVisual,
} from '../data/categoryIcons';
import {
  assertDeletedRows,
  buildCategoriesTree,
  parseBooleanRpc,
  resolveCategoryIdsForFilter,
} from '../services/marketplaceApi';

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

describe('SOUQNA Web Core', () => {
  it('formats Sudanese Pound (ج.س / SDG) prices properly', () => {
    expect(formatCompactPrice(450000, 'SDG')).toBe('450,000 ج.س');
    expect(formatCompactPrice(18500000)).toBe('18,500,000 ج.س');
    expect(formatPrice(0, 'SDG')).toBe('مجاني');
    expect(formatPrice(null, 'SDG')).toBe('السعر غير محدد');
  });

  it('keeps exactly 18 reference main categories', () => {
    expect(REFERENCE_CATEGORY_PRESETS).toHaveLength(18);
  });

  it('groups subcategories by parent_id and expands main category filter', () => {
    const mainId = '10000000-0000-0000-0000-000000000001';
    const subId = '10000000-0000-0000-0000-000000000002';
    const tree = buildCategoriesTree([
      { id: mainId, name_ar: 'السيارات', name_en: 'Cars', slug: 'cars', parent_id: null, created_at: null },
      { id: subId, name_ar: 'تويوتا', name_en: 'Toyota', slug: 'toyota', parent_id: mainId, created_at: null },
    ]);

    expect(tree).toHaveLength(1);
    expect(tree[0].subCategories).toHaveLength(1);
    expect(resolveCategoryIdsForFilter({ categoryId: mainId }, tree)).toEqual([mainId, subId]);
    expect(resolveCategoryIdsForFilter({ categoryId: mainId, subCategoryId: subId }, tree)).toEqual([subId]);

    const slots = buildOrderedCategorySlots(tree);
    expect(slots[0].dbCategory?.id).toBe(mainId);
  });

  it('blocks secret keys and normalizes /rest/v1/ suffix', () => {
    expect(normalizeSupabaseUrl('https://example.supabase.co/rest/v1/')).toBe('https://example.supabase.co');
    const rejected = evaluateSupabaseConfig('https://example.supabase.co', 'sb_secret_forbidden_key');
    expect(rejected.kind).toBe('rejected_security');

    const valid = evaluateSupabaseConfig('https://example.supabase.co/rest/v1/', 'sb_publishable_public_demo');
    expect(valid.kind).toBe('valid');
  });

  it('detects JWT service_role with unpadded Base64URL and allows anon JWT', () => {
    const header = toBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const servicePayload = toBase64Url(JSON.stringify({ role: 'service_role', iss: 'supabase' }));
    const anonPayload = toBase64Url(JSON.stringify({ role: 'anon', iss: 'supabase' }));
    const sig = toBase64Url('fake-signature-bytes');

    expect(isSecretKey(`${header}.${servicePayload}.${sig}`)).toBe(true);
    expect(isSecretKey(`${header}.${anonPayload}.${sig}`)).toBe(false);
    expect(isSecretKey('not.a!valid*jwt')).toBe(false);
  });

  it('resolves category visuals using name_ar, name_en, and slug', () => {
    expect(resolveCategoryVisual('عنوان غير قياسي', 'Real Estate', null).key).toBe('real_estate');
    expect(resolveCategoryVisual('عنوان غير قياسي', null, 'agri-equipment').key).toBe('agriculture');
    expect(resolveCategoryVisual('العقارات', null, null).key).toBe('real_estate');
  });

  it('rejects silent zero-row delete outcomes', () => {
    expect(() => assertDeletedRows([])).toThrow('لم يتم حذف الإعلان');
    expect(() => assertDeletedRows(null)).toThrow('لم يتم حذف الإعلان');
    expect(() => assertDeletedRows([{ id: '10000000-0000-0000-0000-000000000001' }])).not.toThrow();
  });

  it('parses is_admin boolean RPC and translates 42501 error to Arabic', () => {
    expect(parseBooleanRpc(true)).toBe(true);
    expect(parseBooleanRpc('true')).toBe(true);
    expect(parseBooleanRpc(false)).toBe(false);
    expect(parseBooleanRpc({})).toBe(false);

    const msg = parseSupabaseError({ code: '42501', message: 'permission denied for table ads' });
    expect(msg).toContain('RLS / GRANT');
    expect(msg).toContain('ads');
  });

  it('redacts secrets from diagnostic strings', () => {
    const out = redactSecrets('key=sb_publishable_SECRET12345 failed', ['sb_publishable_SECRET12345']);
    expect(out).not.toContain('SECRET12345');
    expect(out).toContain('[REDACTED]');
  });
});
