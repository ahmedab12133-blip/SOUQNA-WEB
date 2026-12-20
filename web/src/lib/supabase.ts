import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type SupabaseConfigStatus =
  | { kind: 'valid'; baseUrl: string; anonKey: string }
  | { kind: 'missing'; reasonAr: string }
  | { kind: 'rejected_security'; reasonAr: string };

export function normalizeSupabaseUrl(rawUrl: string): string {
  let clean = rawUrl.trim().replace(/['"]/g, '');
  clean = clean.replace(/\/rest\/v1\/?$/i, '');
  clean = clean.replace(/\/+$/, '');
  return clean;
}

function isPlaceholder(value: string): boolean {
  const lower = value.toLowerCase();
  return (
    lower.length === 0 ||
    lower.includes('your_project_ref') ||
    lower.includes('your_supabase') ||
    lower.includes('placeholder') ||
    lower.includes('changeme')
  );
}

function decodeBase64Url(segment: string): string | null {
  if (!segment || !/^[A-Za-z0-9\-_]+={0,2}$/.test(segment)) {
    return null;
  }
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '');
  const remainder = normalized.length % 4;
  if (remainder === 1) {
    return null;
  }
  const padded = remainder === 0 ? normalized : normalized.padEnd(normalized.length + (4 - remainder), '=');
  try {
    const binary = atob(padded);
    if (typeof TextDecoder !== 'undefined') {
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    }
    return binary;
  } catch {
    return null;
  }
}

export function isSecretKey(rawKey: string): boolean {
  const clean = rawKey.trim();
  const lower = clean.toLowerCase();
  if (lower.startsWith('sb_secret_') || lower.includes('service_role')) {
    return true;
  }
  // Inspect JWT payload role safely without trusting signature (browser safety guard only)
  const parts = clean.split('.');
  if (parts.length === 3) {
    const json = decodeBase64Url(parts[1]);
    if (json) {
      try {
        const payload: unknown = JSON.parse(json);
        if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
          const role = (payload as Record<string, unknown>).role;
          if (typeof role === 'string' && role.trim().toLowerCase() === 'service_role') {
            return true;
          }
        }
      } catch {
        // Ignore malformed JSON payloads
      }
    }
  }
  return false;
}

export function evaluateSupabaseConfig(
  rawUrl = import.meta.env.VITE_SUPABASE_URL ?? '',
  rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? ''
): SupabaseConfigStatus {
  const url = normalizeSupabaseUrl(String(rawUrl));
  const key = String(rawKey).trim().replace(/['"]/g, '');

  if (isPlaceholder(url) || isPlaceholder(key)) {
    return {
      kind: 'missing',
      reasonAr:
        'قاعدة Supabase غير مرتبطة بعد. أضف VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY (المفتاح العام فقط) في ملف .env أو إعدادات الاستضافة.',
    };
  }

  if (!url.startsWith('https://')) {
    return {
      kind: 'missing',
      reasonAr: 'رابط Supabase غير صالح؛ يجب أن يبدأ بـ https://',
    };
  }

  if (isSecretKey(key)) {
    return {
      kind: 'rejected_security',
      reasonAr: 'تم رفض المفتاح لأسباب أمنية: يُمنع منعاً باتاً استخدام service_role أو sb_secret_ داخل المتصفح.',
    };
  }

  return { kind: 'valid', baseUrl: url, anonKey: key };
}

export const supabaseConfigStatus = evaluateSupabaseConfig();

export const supabase: SupabaseClient | null =
  supabaseConfigStatus.kind === 'valid'
    ? createClient(supabaseConfigStatus.baseUrl, supabaseConfigStatus.anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      })
    : null;

export const SUPABASE_TABLES = {
  ADS: 'ads',
  CATEGORIES: 'categories',
  PROFILES: 'profiles',
  USER_ROLES: 'user_roles',
} as const;

export const SUPABASE_RPCS = {
  IS_ADMIN: 'is_admin',
} as const;
