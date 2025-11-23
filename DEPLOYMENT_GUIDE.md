# دليل إطلاق الموقع للعامة 🚀

## الخيارات المتاحة للإطلاق

### 1. Vercel (موصى به - الأسهل والأسرع) ⭐

Vercel هو منصة الإطلاق الرسمية لـ Next.js وتوفر إطلاق مجاني وسريع.

#### الخطوات:

1. **إنشاء حساب على Vercel**
   - اذهب إلى [vercel.com](https://vercel.com)
   - سجل حساب جديد (يمكن استخدام GitHub)

2. **رفع المشروع على GitHub**
   ```bash
   # في مجلد المشروع
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

3. **ربط المشروع مع Vercel**
   - في Vercel، اضغط "New Project"
   - اختر المشروع من GitHub
   - Vercel سيكتشف تلقائياً أنه Next.js
   - اضغط "Deploy"

4. **النتيجة**
   - خلال دقائق، ستحصل على رابط مثل: `your-app.vercel.app`
   - يمكنك إضافة نطاق مخصص لاحقاً

#### المميزات:
- ✅ مجاني تماماً
- ✅ SSL تلقائي
- ✅ تحديثات تلقائية عند push
- ✅ أداء عالي
- ✅ دعم Next.js كامل

---

### 2. Netlify

#### الخطوات:

1. **إنشاء حساب على Netlify**
   - اذهب إلى [netlify.com](https://netlify.com)
   - سجل حساب جديد

2. **رفع المشروع على GitHub** (نفس الخطوات أعلاه)

3. **ربط المشروع**
   - اضغط "New site from Git"
   - اختر GitHub والمشروع
   - Build command: `npm run build`
   - Publish directory: `.next`
   - اضغط "Deploy"

#### المميزات:
- ✅ مجاني
- ✅ SSL تلقائي
- ✅ CDN عالمي

---

### 3. استضافة عادية (VPS/Shared Hosting)

إذا كان لديك استضافة عادية:

#### الخطوات:

1. **بناء المشروع محلياً**
   ```bash
   npm run build
   ```

2. **رفع الملفات**
   - ارفع مجلد `.next`
   - ارفع `public`
   - ارفع `package.json`
   - ارفع `next.config.ts`

3. **تثبيت المكتبات على الخادم**
   ```bash
   npm install --production
   ```

4. **تشغيل الموقع**
   ```bash
   npm start
   ```

5. **استخدام PM2 (موصى به)**
   ```bash
   npm install -g pm2
   pm2 start npm --name "quran-app" -- start
   pm2 save
   pm2 startup
   ```

#### المميزات:
- ✅ تحكم كامل
- ⚠️ يحتاج إعدادات إضافية
- ⚠️ يجب إعداد Nginx/Apache

---

### 4. Railway

#### الخطوات:

1. اذهب إلى [railway.app](https://railway.app)
2. سجل حساب جديد
3. اضغط "New Project"
4. اختر "Deploy from GitHub repo"
5. اختر المشروع
6. Railway سيكتشف تلقائياً الإعدادات

#### المميزات:
- ✅ سهل الاستخدام
- ✅ مجاني للبداية
- ✅ SSL تلقائي

---

## التحضير قبل الإطلاق

### 1. اختبار الموقع محلياً

```bash
# بناء المشروع
npm run build

# تشغيله في وضع الإنتاج
npm start
```

### 2. التحقق من:
- [ ] جميع الصفحات تعمل
- [ ] البحث والتصفية تعمل
- [ ] مشغل الصوت يعمل
- [ ] التصميم متجاوب
- [ ] لا توجد أخطاء في Console

### 3. تحسين الأداء (اختياري)

- تحسين الصور (إن وجدت)
- تفعيل Compression
- استخدام CDN للخطوط

---

## إعدادات مهمة

### ملف `.env` (إن احتجت متغيرات بيئة)

```env
# مثال (حالياً لا تحتاج متغيرات)
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### ملف `next.config.ts`

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // إضافة إعدادات أخرى إن احتجت
};

export default nextConfig;
```

---

## إضافة نطاق مخصص (Domain)

### في Vercel:
1. اذهب إلى Project Settings
2. اضغط "Domains"
3. أضف النطاق الخاص بك
4. اتبع التعليمات لإعداد DNS

### في Netlify:
1. اذهب إلى Domain settings
2. اضغط "Add custom domain"
3. أضف النطاق
4. اتبع التعليمات

---

## الخطوات السريعة (Vercel - الأسهل)

```bash
# 1. تأكد أنك في مجلد المشروع
cd my-quran-app

# 2. تأكد من وجود git
git init
git add .
git commit -m "Ready for deployment"

# 3. ارفع على GitHub
git remote add origin https://github.com/YOUR_USERNAME/quran-app.git
git push -u origin main

# 4. اذهب إلى vercel.com
# 5. اضغط "New Project"
# 6. اختر المشروع
# 7. اضغط "Deploy"
# 8. انتظر دقائق قليلة
# 9. احصل على الرابط!
```

---

## بعد الإطلاق

### 1. اختبار الموقع
- افتح الرابط على أجهزة مختلفة
- اختبر على الهاتف
- تأكد من سرعة التحميل

### 2. مشاركة الرابط
- شارك الرابط مع الأصدقاء والعائلة
- انشره على وسائل التواصل الاجتماعي

### 3. مراقبة الأداء
- راقب الإحصائيات في Vercel/Netlify
- تحقق من الأخطاء إن وجدت

---

## الدعم والمساعدة

إذا واجهت أي مشاكل:
1. تحقق من Console للأخطاء
2. راجع ملفات Log في Vercel/Netlify
3. تأكد من أن جميع المكتبات محدثة

---

## التوصية النهائية

**نوصي بشدة باستخدام Vercel** لأنه:
- ✅ الأسهل والأسرع
- ✅ مجاني تماماً
- ✅ محسّن لـ Next.js
- ✅ SSL تلقائي
- ✅ تحديثات تلقائية

---

**جاهز للإطلاق! 🎉**

