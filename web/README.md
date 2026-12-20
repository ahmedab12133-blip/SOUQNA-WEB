# SOUQNA (سُوقنا) — النسخة الإلكترونية الرسمية (Web)

واجهة ويب مستقلة مبنية بـ **React + TypeScript + Vite + Tailwind CSS** بهوية بصرية كحلية وزمردية وذهبية واتجاه عربي كامل (**RTL**)، متصلة بنفس مشروع **Supabase** الحالي المستخدم في تطبيق Android (دون أي تعديل على تطبيق Android أو قاعدة البيانات).

## التشغيل المحلي
```bash
cd web
cp .env.example .env
# أضف VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY (المفتاح العام فقط — ممنوع service_role)
npm install
npm run dev
```

## التحقق والاختبارات والبناء
```bash
cd web
npm run typecheck
npm test
npm run build
```

## النشر السريع (Vercel / Netlify / Cloudflare Pages)
- اربط نفس مستودع GitHub.
- عيّن **Root Directory** إلى `web`.
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- أضف متغيرات البيئة العامة فقط: `VITE_SUPABASE_URL` و`VITE_SUPABASE_ANON_KEY`.
- أضف رابط `https://<your-domain>/reset-password` إلى **Redirect URLs** في لوحة Supabase Auth (مع الإبقاء على `souqna://reset-password` الخاص بـ Android).
