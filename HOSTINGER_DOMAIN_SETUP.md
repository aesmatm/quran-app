# ربط الدومين من Hostinger بالموقع 🎯

## الخيار 1: استخدام Vercel مع الدومين (موصى به) ⭐

### الخطوات:

#### 1. إطلاق الموقع على Vercel أولاً

1. ارفع المشروع على GitHub (كما شرحنا سابقاً)
2. أطلقه على Vercel
3. احصل على الرابط المؤقت: `your-app.vercel.app`

#### 2. إضافة الدومين في Vercel

1. اذهب إلى **Project Settings** في Vercel
2. اضغط على **Domains**
3. أضف الدومين الخاص بك (مثال: `quran.yourdomain.com` أو `yourdomain.com`)
4. Vercel سيعطيك إعدادات DNS المطلوبة

#### 3. إعداد DNS في Hostinger

1. اذهب إلى **Hostinger Control Panel**
2. اضغط على **Domains** → اختر الدومين
3. اضغط على **DNS / Nameservers**
4. أضف السجلات التالية:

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

**إذا أردت استخدام subdomain (quran.yourdomain.com):**
```
Type: CNAME
Name: quran
Value: cname.vercel-dns.com
TTL: 3600
```

#### 4. الانتظار والتحقق

- انتظر 5-30 دقيقة حتى تنتشر التغييرات
- Vercel سيتحقق تلقائياً من الإعدادات
- عندما يظهر ✅ بجانب الدومين، يعني أنه جاهز!

---

## الخيار 2: استخدام Netlify مع الدومين

### الخطوات:

#### 1. إطلاق الموقع على Netlify

1. ارفع المشروع على GitHub
2. أطلقه على Netlify
3. احصل على الرابط المؤقت: `your-app.netlify.app`

#### 2. إضافة الدومين في Netlify

1. اذهب إلى **Site settings** → **Domain management**
2. اضغط **Add custom domain**
3. أدخل الدومين الخاص بك
4. Netlify سيعطيك إعدادات DNS

#### 3. إعداد DNS في Hostinger

**للدومين الرئيسي:**
```
Type: A
Name: @
Value: 75.2.60.5
TTL: 3600

Type: CNAME
Name: www
Value: your-app.netlify.app
TTL: 3600
```

**لـ Subdomain:**
```
Type: CNAME
Name: quran
Value: your-app.netlify.app
TTL: 3600
```

---

## الخيار 3: الاستضافة مباشرة على Hostinger

إذا كان لديك استضافة على Hostinger وترغب في رفع الموقع مباشرة:

### الخطوات:

#### 1. بناء المشروع محلياً

```bash
cd my-quran-app
npm run build
```

#### 2. رفع الملفات إلى Hostinger

**الملفات المطلوبة:**
- مجلد `.next`
- مجلد `public`
- ملف `package.json`
- ملف `next.config.ts`
- ملف `tsconfig.json`
- ملف `postcss.config.mjs`

**استخدم File Manager أو FTP:**
- ارفع الملفات إلى مجلد `public_html` أو المجلد المخصص

#### 3. تثبيت Node.js على Hostinger

1. اذهب إلى **Advanced** → **Node.js**
2. اختر **Node.js Version** (18 أو أحدث)
3. اضغط **Create Application**
4. حدد المجلد الذي رفعت فيه الملفات

#### 4. تشغيل الموقع

```bash
# في Terminal الخاص بـ Hostinger
npm install --production
npm start
```

#### 5. إعداد Nginx (إن احتجت)

قد تحتاج إلى إعداد Nginx للربط مع الدومين.

---

## إعدادات DNS الشائعة في Hostinger

### للربط مع Vercel:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### للربط مع Netlify:

```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: your-app.netlify.app
```

---

## نصائح مهمة

### 1. استخدام Subdomain (موصى به)
- استخدم `quran.yourdomain.com` بدلاً من الدومين الرئيسي
- أسهل في الإعداد
- لا يؤثر على موقعك الرئيسي إن كان موجوداً

### 2. SSL Certificate
- Vercel و Netlify يوفران SSL مجانياً تلقائياً
- سيصبح الموقع `https://` تلقائياً

### 3. وقت الانتشار
- DNS changes قد تستغرق 5 دقائق إلى 48 ساعة
- عادة ما تكون خلال 30 دقيقة

### 4. التحقق من الإعدادات
- استخدم [whatsmydns.net](https://whatsmydns.net) للتحقق من انتشار DNS
- تأكد من أن القيم صحيحة

---

## خطوات سريعة (Vercel + Hostinger)

```bash
# 1. ارفع المشروع على GitHub
git init
git add .
git commit -m "Ready for deployment"
git remote add origin https://github.com/YOUR_USERNAME/quran-app.git
git push -u origin main

# 2. أطلقه على Vercel
# - اذهب إلى vercel.com
# - اضغط New Project
# - اختر المشروع
# - اضغط Deploy

# 3. أضف الدومين في Vercel
# - Project Settings → Domains
# - أضف الدومين

# 4. أضف DNS records في Hostinger
# - اذهب إلى DNS settings
# - أضف السجلات التي أعطاك إياها Vercel

# 5. انتظر 5-30 دقيقة
# 6. جاهز! 🎉
```

---

## الدعم

إذا واجهت مشاكل:
1. تحقق من DNS records في Hostinger
2. تأكد من أن القيم صحيحة
3. انتظر وقتاً كافياً للانتشار
4. راجع إعدادات Vercel/Netlify

---

## التوصية

**نوصي بشدة باستخدام Vercel + Hostinger Domain** لأنه:
- ✅ أسهل في الإعداد
- ✅ SSL مجاني تلقائياً
- ✅ أداء عالي
- ✅ تحديثات تلقائية
- ✅ لا تحتاج إدارة الخادم

---

**جاهز للربط! 🚀**

