import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, Lock, Mail, Phone, User } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { ConnectionNotice } from '../components/ConnectionNotice';
import { useAuth } from '../context/AuthContext';
import { supabaseConfigStatus } from '../lib/supabase';

type Mode = 'signin' | 'signup' | 'forgot';

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const { signIn, signUp, sendPasswordRecovery } = useAuth();

  const [mode, setMode] = useState<Mode>('signin');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (mode === 'forgot') {
        await sendPasswordRecovery(email);
        setSuccessMsg('تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني.');
      } else if (mode === 'signup') {
        if (fullName.trim().length < 2) {
          throw new Error('يرجى إدخال الاسم الكامل.');
        }
        if (password.length < 6) {
          throw new Error('كلمة المرور يجب أن تكون 6 أحرف على الأقل.');
        }
        if (password !== confirmPassword) {
          throw new Error('كلمتا المرور غير متطابقتين.');
        }
        const { needsConfirmation } = await signUp(email, password, fullName, phone);
        if (needsConfirmation) {
          setSuccessMsg('تم إنشاء الحساب بنجاح. يرجى تأكيد بريدك الإلكتروني ثم تسجيل الدخول.');
          setMode('signin');
          setPassword('');
          setConfirmPassword('');
        } else {
          navigate('/profile');
        }
      } else {
        await signIn(email, password);
        navigate('/profile');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center px-4 py-10 animate-fade-up">
      <div className="w-full max-w-[460px]">
        <div className="text-center mb-6">
          <BrandLogo darkText className="justify-center" />
          <h1 className="mt-4 font-display font-black text-2xl text-navy-900">
            {mode === 'signin'
              ? 'مرحباً بعودتك إلى سُوقنا'
              : mode === 'signup'
              ? 'إنشاء حساب جديد'
              : 'استعادة كلمة المرور'}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {mode === 'forgot'
              ? 'أدخل بريدك الإلكتروني وسنرسل لك رابط تعيين كلمة مرور جديدة'
              : 'حسابك موحّد بين تطبيق Android والموقع الإلكتروني عبر Supabase Auth'}
          </p>
        </div>

        <div className="mb-4">
          <ConnectionNotice />
        </div>

        <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-6 sm:p-7">
          {mode !== 'forgot' && (
            <div className="grid grid-cols-2 rounded-xl bg-canvas-tile p-1 mb-5">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError(null);
                  setSuccessMsg(null);
                }}
                className={`rounded-lg py-2.5 text-sm font-display font-bold transition ${
                  mode === 'signin' ? 'bg-navy-900 text-gold-300 shadow' : 'text-slate-600'
                }`}
              >
                تسجيل الدخول
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError(null);
                  setSuccessMsg(null);
                }}
                className={`rounded-lg py-2.5 text-sm font-display font-bold transition ${
                  mode === 'signup' ? 'bg-navy-900 text-gold-300 shadow' : 'text-slate-600'
                }`}
              >
                حساب جديد
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1.5">الاسم الكامل</label>
                  <div className="relative">
                    <User className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile pr-10 pl-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy-900 mb-1.5">رقم الهاتف (اختياري)</label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/[^\d+]/g, ''))}
                      placeholder="+249..."
                      className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile pr-10 pl-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile pr-10 pl-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1.5">كلمة المرور</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile pr-10 pl-10 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy-900"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1.5">تأكيد كلمة المرور</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile pr-10 pl-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
                  />
                </div>
              </div>
            )}

            {successMsg && (
              <div className="rounded-xl border border-emeraldBrand-500/30 bg-emeraldBrand-50 px-4 py-3 text-sm font-medium text-emeraldBrand-900">
                {successMsg}
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || supabaseConfigStatus.kind !== 'valid'}
              className="btn-gold w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl font-display text-[15px] font-extrabold shadow-gold disabled:opacity-60"
            >
              {loading && <Loader2 className="h-5 w-5 animate-spin" />}
              <span>
                {mode === 'signin'
                  ? 'تسجيل الدخول'
                  : mode === 'signup'
                  ? 'إنشاء الحساب'
                  : 'إرسال رابط الاستعادة'}
              </span>
            </button>

            <div className="text-center pt-1">
              {mode === 'signin' ? (
                <button
                  type="button"
                  onClick={() => {
                    setMode('forgot');
                    setError(null);
                    setSuccessMsg(null);
                  }}
                  className="text-sm font-semibold text-emeraldBrand-700 hover:text-gold-600"
                >
                  نسيت كلمة المرور؟
                </button>
              ) : mode === 'forgot' ? (
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setError(null);
                    setSuccessMsg(null);
                  }}
                  className="text-sm font-semibold text-emeraldBrand-700 hover:text-gold-600"
                >
                  العودة لتسجيل الدخول
                </button>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
