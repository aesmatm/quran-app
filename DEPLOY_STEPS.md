# خطوات رفع المشروع على Hostinger بالترتيب 🚀

## الخطوة 1: التحضير النهائي

### 1.1 التحقق من أن المشروع يعمل محلياً
```bash
cd my-quran-app
npm run build
npm start
```
- افتح `http://localhost:3000` وتأكد أن كل شيء يعمل
- اختبر جميع الصفحات والميزات

### 1.2 تحديث Domain في الكود (مهم!)
افتح `app/layout.tsx` واستبدل `https://your-domain.com` بالدومين الفعلي:
- في `metadataBase`
- في `openGraph.url`
- في `structuredData.url`

مثال:
```typescript
metadataBase: new URL("https://quran.yourdomain.com"),
```

---

## الخطوة 2: رفع المشروع على GitHub

### 2.1 إنشاء حساب على GitHub (إن لم يكن موجوداً)
1. اذهب إلى [github.com](https://github.com)
2. اضغط **"Sign up"**
3. املأ البيانات وأنشئ الحساب

### 2.2 إنشاء Repository جديد
1. اضغط على **"+"** في الأعلى → **"New repository"**
2. أدخل اسم المشروع (مثال: `quran-app`)
3. اختر **Public** أو **Private**
4. **لا** تضع علامة على "Initialize with README"
5. اضغط **"Create repository"**

### 2.3 رفع الملفات على GitHub

افتح Terminal في مجلد المشروع (`my-quran-app`) ونفذ:

```bash
# تهيئة Git
git init

# إضافة جميع الملفات
git add .

# عمل Commit
git commit -m "Initial commit - Quran App ready for deployment"

# إضافة Remote (استبدل YOUR_USERNAME و REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# تغيير اسم الفرع إلى main
git branch -M main

# رفع الملفات
git push -u origin main
```

**ملاحظة:** إذا طُلب منك اسم المستخدم وكلمة المرور:
- **Username:** اسم المستخدم على GitHub
- **Password:** Personal Access Token (ليس كلمة المرور العادية)
  - لإنشاء Token: GitHub → Settings → Developer settings → Personal access tokens → Generate new token (classic)
  - اختر الصلاحيات: `repo` (كامل)
  - انسخ الـ Token واستخدمه ككلمة مرور

---

## الخطوة 3: إطلاق الموقع على Vercel

### 3.1 إنشاء حساب على Vercel
1. اذهب إلى [vercel.com](https://vercel.com)
2. اضغط **"Sign Up"**
3. اختر **"Continue with GitHub"** (الأسهل)
4. وافق على الصلاحيات

### 3.2 ربط المشروع
1. بعد التسجيل، اضغط **"Add New..."** → **"Project"**
2. اختر **"Import Git Repository"**
3. اختر المشروع من GitHub (قد تحتاج الموافقة على الوصول)
4. Vercel سيكتشف تلقائياً أنه Next.js

### 3.3 إعدادات البناء (عادة لا تحتاج تغيير)
- **Framework Preset:** Next.js (تلقائي)
- **Root Directory:** `./` (افتراضي)
- **Build Command:** `npm run build` (تلقائي)
- **Output Directory:** `.next` (تلقائي)
- **Install Command:** `npm install` (تلقائي)

### 3.4 النشر
1. اضغط **"Deploy"**
2. انتظر 2-3 دقائق حتى يكتمل البناء
3. عند الانتهاء، ستحصل على رابط مثل: `https://quran-app-xyz.vercel.app`

### 3.5 التحقق من النشر
- افتح الرابط وتأكد أن الموقع يعمل
- اختبر جميع الصفحات والميزات

---

## الخطوة 4: ربط الدومين من Hostinger

### 4.1 إضافة الدومين في Vercel
1. في Vercel، اذهب إلى **Project Settings**
2. اضغط على **"Domains"** من القائمة الجانبية
3. أدخل الدومين الخاص بك:
   - للدومين الرئيسي: `yourdomain.com`
   - للـ Subdomain: `quran.yourdomain.com` (موصى به)
4. اضغط **"Add"**
5. Vercel سيعطيك إعدادات DNS المطلوبة

**مثال على الإعدادات:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### 4.2 إعداد DNS في Hostinger

#### أ. الدخول إلى Hostinger
1. اذهب إلى [hpanel.hostinger.com](https://hpanel.hostinger.com)
2. سجل الدخول بحسابك

#### ب. الوصول إلى إعدادات DNS
1. اضغط على **"Domains"** من القائمة الجانبية
2. اختر الدومين الخاص بك
3. اضغط على **"DNS / Nameservers"**

#### ج. إضافة السجلات

**إذا أردت استخدام الدومين الرئيسي (yourdomain.com):**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600

Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

**إذا أردت استخدام subdomain (quran.yourdomain.com) - موصى به:**
```
Type: CNAME
Name: quran
Value: cname.vercel-dns.com
TTL: 3600
```

#### د. حفظ التغييرات
1. اضغط **"Save"** أو **"Add Record"**
2. تأكد من حفظ جميع السجلات

### 4.3 الانتظار والتحقق
- انتظر 5-30 دقيقة حتى تنتشر التغييرات
- يمكنك التحقق من الانتشار على [whatsmydns.net](https://whatsmydns.net)
- أدخل الدومين واختر "CNAME" أو "A" حسب ما أضفته
- Vercel سيتحقق تلقائياً من الإعدادات
- عندما يظهر ✅ بجانب الدومين في Vercel، يعني أنه جاهز!

---

## الخطوة 5: تحديث Domain في الكود (إن لم تكن فعلتها)

### 5.1 تحديث الملفات
افتح `app/layout.tsx` واستبدل `https://your-domain.com` بالدومين الفعلي في:
- `metadataBase`
- `openGraph.url`
- `structuredData.url`

### 5.2 رفع التغييرات
```bash
git add .
git commit -m "Update domain URLs"
git push
```

Vercel سيحدث الموقع تلقائياً خلال دقائق!

---

## الخطوة 6: التحقق النهائي

### 6.1 اختبار الموقع
- [ ] الموقع يفتح على الدومين الجديد
- [ ] جميع الصفحات تعمل
- [ ] البحث والتصفية تعمل
- [ ] مشغل الصوت يعمل
- [ ] التصميم متجاوب على الهاتف
- [ ] SSL يعمل (https://)
- [ ] لا توجد أخطاء في Console

### 6.2 اختبار SEO
- افتح [Google Search Console](https://search.google.com/search-console)
- أضف الموقع
- أضف Sitemap (يمكن إضافته لاحقاً)
- تحقق من أن Google يرى الموقع

---

## ملخص الخطوات السريعة

```bash
# 1. التحضير
cd my-quran-app
npm run build
npm start  # اختبر محلياً

# 2. رفع على GitHub
git init
git add .
git commit -m "Ready for deployment"
git remote add origin https://github.com/YOUR_USERNAME/quran-app.git
git branch -M main
git push -u origin main

# 3. Vercel
# - اذهب إلى vercel.com
# - اضغط New Project
# - اختر المشروع
# - اضغط Deploy

# 4. Hostinger DNS
# - اذهب إلى hpanel.hostinger.com
# - Domains → DNS
# - أضف السجلات من Vercel

# 5. انتظر 5-30 دقيقة
# 6. جاهز! 🎉
```

---

## حل المشاكل الشائعة

### المشكلة: الموقع لا يفتح على الدومين
**الحل:**
- تحقق من إعدادات DNS في Hostinger
- انتظر وقتاً كافياً (حتى 48 ساعة)
- تحقق من أن Vercel يظهر ✅ بجانب الدومين
- استخدم [whatsmydns.net](https://whatsmydns.net) للتحقق

### المشكلة: أخطاء في البناء على Vercel
**الحل:**
- تحقق من Logs في Vercel
- تأكد من أن جميع المكتبات محدثة
- تحقق من أن Node.js version صحيح (18+)

### المشكلة: الصوت لا يعمل
**الحل:**
- تحقق من أن `/api/reciters` يعمل
- تحقق من CORS settings
- افتح Console في المتصفح وراجع الأخطاء

---

## نصائح مهمة

1. **استخدم Subdomain:** استخدم `quran.yourdomain.com` بدلاً من الدومين الرئيسي
2. **SSL:** Vercel يوفر SSL مجانياً تلقائياً
3. **النسخ الاحتياطي:** احتفظ بنسخة من المشروع على GitHub
4. **المراقبة:** راقب إحصائيات Vercel للأداء
5. **التحديثات:** كل `git push` يحدث الموقع تلقائياً

---

## الدعم

إذا واجهت مشاكل:
1. راجع ملفات Log في Vercel
2. تحقق من إعدادات DNS في Hostinger
3. راجع [وثائق Vercel](https://vercel.com/docs)
4. راجع [دعم Hostinger](https://www.hostinger.com/contact)

---

**جاهز للرفع! اتبع الخطوات بالترتيب وستحصل على موقعك على الإنترنت خلال ساعة! 🎉**

