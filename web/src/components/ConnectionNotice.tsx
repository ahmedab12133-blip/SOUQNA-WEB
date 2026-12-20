import React from 'react';
import { AlertTriangle, Database } from 'lucide-react';
import { supabaseConfigStatus } from '../lib/supabase';

export const ConnectionNotice: React.FC = () => {
  if (supabaseConfigStatus.kind === 'valid') return null;

  const isSecurity = supabaseConfigStatus.kind === 'rejected_security';

  return (
    <div
      className={`rounded-2xl border px-4 py-3.5 text-sm flex items-start gap-3 ${
        isSecurity
          ? 'bg-red-50 border-red-200 text-red-900'
          : 'bg-gold-100/70 border-gold-400/50 text-navy-900'
      }`}
      role="status"
    >
      {isSecurity ? (
        <AlertTriangle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
      ) : (
        <Database className="h-5 w-5 shrink-0 text-gold-700 mt-0.5" />
      )}
      <div className="leading-relaxed">
        <p className="font-display font-bold">
          {isSecurity ? 'تم رفض مفتاح سري لأسباب أمنية' : 'الموقع جاهز للربط بمشروع Supabase الحالي'}
        </p>
        <p className="text-xs sm:text-[13px] opacity-85 mt-0.5">
          {supabaseConfigStatus.reasonAr}
        </p>
      </div>
    </div>
  );
};
