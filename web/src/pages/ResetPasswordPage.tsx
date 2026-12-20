import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Lock } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';

export const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const { updatePassword } = useAuth();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (newPassword.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('كلمتا المرور غير متطابقتين.');
      return;
    }
    setLoading(true);
    try {
      await updatePassword(newPassword);
      setDone(true);
      setTimeout(() => navigate('/profile'), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحديث كلمة المرور.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[440px] rounded-[24px] bg-white border border-slate-200/80 shadow-card p-7">
        <div className="text-center mb-6">
          <BrandLogo darkText className="justify-center" />
          <h1 className="mt-4 font-display font-black text-2xl text-navy-900">تعيين كلمة مرور جديدة</h1>
        </div>

        {done ? (
          <div className="rounded-xl bg-emeraldBrand-50 border border-emeraldBrand-500/30 p-4 text-center text-sm font-semibold text-emeraldBrand-900">
            تم تغيير كلمة المرور بنجاح! جارٍ نقلك إلى حسابك...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">كلمة المرور الجديدة</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile pr-10 pl-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">تأكيد كلمة المرور الجديدة</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile pr-10 pl-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl font-display font-extrabold"
            >
              {loading && <Loader2 className="h-5 w-5 animate-spin" />}
              <span>حفظ كلمة المرور</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
