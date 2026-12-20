import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  CheckCircle2,
  Database,
  Loader2,
  PlusCircle,
  Save,
  Shield,
  User,
  Wifi,
} from 'lucide-react';
import { ListingCard } from '../components/ListingCard';
import { useAuth } from '../context/AuthContext';
import {
  fetchUserAds,
  saveUserProfile,
  testCategoriesConnection,
} from '../services/marketplaceApi';
import type { ConnectionTestResult, MainCategory } from '../types/marketplace';

interface ProfilePageProps {
  categories: MainCategory[];
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ categories }) => {
  const { user, profile, isAdmin, isLoading: authLoading, refreshProfile } = useAuth();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('ar');
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const [saveErr, setSaveErr] = useState<string | null>(null);
  const [connResult, setConnResult] = useState<ConnectionTestResult>({ status: 'idle' });

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name);
      setPhone(profile.phone ?? '');
      setPreferredLanguage(profile.preferred_language || 'ar');
    }
  }, [profile]);

  const { data: myAds = [], isLoading: loadingAds } = useQuery({
    queryKey: ['my_ads', user?.id, categories.length],
    queryFn: () => fetchUserAds(user!.id, categories),
    enabled: Boolean(user),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setSaveMsg(null);
    setSaveErr(null);
    try {
      await saveUserProfile(user.id, user.email ?? '', {
        full_name: fullName,
        phone,
        preferred_language: preferredLanguage,
      });
      await refreshProfile();
      setSaveMsg('تم حفظ بيانات الملف الشخصي بنجاح.');
    } catch (err) {
      setSaveErr(err instanceof Error ? err.message : 'تعذر حفظ البيانات.');
    } finally {
      setSaving(false);
    }
  };

  const runConnectionTest = async () => {
    setConnResult({ status: 'testing' });
    const result = await testCategoriesConnection();
    setConnResult(result);
  };

  if (!authLoading && !user) {
    return (
      <div className="max-w-[600px] mx-auto px-4 py-14 text-center">
        <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-10">
          <h1 className="font-display font-black text-2xl text-navy-900">سجّل دخولك للوصول إلى حسابك</h1>
          <p className="mt-2 text-sm text-slate-600">يمكنك إدارة ملفك الشخصي وإعلاناتك بعد تسجيل الدخول.</p>
          <Link to="/auth" className="btn-gold inline-flex items-center justify-center rounded-xl px-7 py-3 mt-6 font-display text-sm font-extrabold">
            دخول / إنشاء حساب
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-up">
      {/* Profile Hero Header */}
      <div className="rounded-[24px] bg-gradient-to-l from-navy-950 via-navy-800 to-navy-900 p-6 sm:p-8 text-white shadow-card border border-gold-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-500/20 border border-gold-400/40 text-gold-300">
            {isAdmin ? <Shield className="h-8 w-8" /> : <User className="h-8 w-8" />}
          </div>
          <div>
            <h1 className="font-display font-black text-2xl">
              {profile?.full_name || user?.email?.split('@')[0] || 'حسابي'}
            </h1>
            <p className="text-sm text-white/70">{user?.email}</p>
            {isAdmin && (
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-gold-500/25 border border-gold-400/40 px-2.5 py-0.5 text-xs font-bold text-gold-300">
                <Shield className="h-3 w-3" />
                حساب مسؤول (is_admin = true)
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {isAdmin && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 rounded-xl border border-gold-400/60 bg-gold-500/15 px-4 py-2.5 text-sm font-display font-bold text-gold-300 hover:bg-gold-500/25"
            >
              <Shield className="h-4 w-4" />
              <span>لوحة الإدارة</span>
            </Link>
          )}
          <Link
            to="/ads/new"
            className="btn-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-display font-extrabold"
          >
            <PlusCircle className="h-4 w-4" />
            <span>أضف إعلان جديد</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Form */}
        <div className="lg:col-span-5 space-y-5">
          <form
            onSubmit={handleSave}
            className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-6 space-y-4"
          >
            <h2 className="font-display font-black text-lg text-navy-900 flex items-center gap-2">
              <span className="section-dash" />
              <span>بيانات الملف الشخصي</span>
            </h2>

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">الاسم الكامل</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-11 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">رقم الهاتف</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d+]/g, ''))}
                className="h-11 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">اللغة المفضلة</label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="h-11 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
              >
                <option value="ar">العربية</option>
                <option value="en">English</option>
              </select>
            </div>

            {saveMsg && (
              <div className="rounded-xl bg-emeraldBrand-50 border border-emeraldBrand-500/30 px-3.5 py-2.5 text-xs font-semibold text-emeraldBrand-900 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {saveMsg}
              </div>
            )}
            {saveErr && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-800">
                {saveErr}
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="btn-gold w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl font-display text-sm font-extrabold"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              <span>حفظ التغييرات</span>
            </button>
          </form>

          {/* Read-only Live Connection Check */}
          <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-6">
            <div className="flex items-center gap-2 font-display font-bold text-sm text-navy-900 mb-2">
              <Database className="h-4 w-4 text-emeraldBrand-700" />
              <span>فحص اتصال Supabase (للقراءة فقط)</span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              ينفذ طلب قراءة واحد لجدول categories دون أي تعديل على البيانات أو إظهار أي مفاتيح.
            </p>
            <button
              type="button"
              onClick={runConnectionTest}
              disabled={connResult.status === 'testing'}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-navy-900/20 bg-canvas-tile py-2.5 text-sm font-bold text-navy-900 hover:border-emeraldBrand-700 hover:text-emeraldBrand-700 transition"
            >
              {connResult.status === 'testing' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Wifi className="h-4 w-4" />
              )}
              <span>اختبار الاتصال بقاعدة البيانات</span>
            </button>

            {connResult.status === 'success' && (
              <div className="mt-3 rounded-xl bg-emeraldBrand-50 border border-emeraldBrand-500/30 p-3 text-xs text-emeraldBrand-900">
                نجح الاتصال بقاعدة البيانات (HTTP {connResult.httpCode} • {connResult.latencyMs}ms • سجلات: {connResult.rowCount}
                {connResult.sampleNameAr ? ` • عينة: ${connResult.sampleNameAr}` : ''})
              </div>
            )}
            {connResult.status === 'config_error' && (
              <div className="mt-3 rounded-xl bg-gold-100 border border-gold-400/50 p-3 text-xs text-navy-900">
                {connResult.reasonAr}
              </div>
            )}
            {(connResult.status === 'permission_error' || connResult.status === 'network_failure') && (
              <div className="mt-3 rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-800">
                {connResult.reasonAr}
              </div>
            )}
          </div>
        </div>

        {/* User's Ads */}
        <div className="lg:col-span-7">
          <h2 className="font-display font-black text-lg text-navy-900 flex items-center gap-2 mb-4">
            <span className="section-dash" />
            <span>إعلاناتي ({myAds.length})</span>
          </h2>

          {loadingAds ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-[240px] rounded-[20px] bg-white animate-pulse border border-canvas-border" />
              ))}
            </div>
          ) : myAds.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {myAds.map((ad) => (
                <ListingCard key={ad.id} listing={ad} showStatusBadge />
              ))}
            </div>
          ) : (
            <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-10 text-center">
              <p className="font-display font-bold text-navy-900">لم تقم بنشر أي إعلان بعد</p>
              <Link
                to="/ads/new"
                className="btn-gold inline-flex items-center gap-2 rounded-xl px-5 py-2.5 mt-4 text-sm font-display font-extrabold"
              >
                <PlusCircle className="h-4 w-4" />
                <span>أضف إعلانك الأول</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
