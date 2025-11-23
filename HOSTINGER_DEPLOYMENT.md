# دليل رفع الموقع على Hostinger 🚀

## الطريقة الموصى بها: Vercel + ربط الدومين من Hostinger ⭐

هذه الطريقة الأسهل والأفضل لأن:
- ✅ مجانية تماماً
- ✅ SSL تلقائي
- ✅ أداء عالي
- ✅ تحديثات تلقائية
- ✅ لا تحتاج إدارة خادم

---

## الخطوات التفصيلية:

### 1️⃣ إعداد المشروع للرفع

```bash
# تأكد أنك في مجلد المشروع
cd my-quran-app

# تحقق من أن الموقع يعمل محلياً
npm run build
npm start
```

### 2️⃣ رفع المشروع على GitHub

#### أ. إنشاء Repository جديد على GitHub

1. اذهب إلى [github.com](https://github.com)
2. اضغط على **"+"** في الأعلى → **"New repository"**
3. أدخل اسم المشروع (مثال: `quran-app`)
4. اختر **Public** أو **Private**
5. **لا** تضع علامة على "Initialize with README"
6. اضغط **"Create repository"**

#### ب. رفع الملفات على GitHub

```bash
# في مجلد المشروع (my-quran-app)
git init
git add .
git commit -m "Initial commit - Quran App ready for deployment"

# استبدل YOUR_USERNAME و REPO_NAME بالقيم الصحيحة
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

**ملاحظة:** إذا طُلب منك اسم المستخدم وكلمة المرور، استخدم:
- **Username:** اسم المستخدم على GitHub
- **Password:** Personal Access Token (ليس كلمة المرور العادية)
  - لإنشاء Token: GitHub → Settings → Developer settings → Personal access tokens → Generate new token

### 3️⃣ إطلاق الموقع على Vercel

1. اذهب إلى [vercel.com](https://vercel.com)
2. اضغط **"Sign Up"** (يمكن استخدام GitHub مباشرة)
3. بعد التسجيل، اضغط **"Add New..."** → **"Project"**
4. اختر **"Import Git Repository"**
5. اختر المشروع من GitHub (قد تحتاج الموافقة على الوصول)
6. Vercel سيكتشف تلقائياً أنه Next.js
7. اضغط **"Deploy"**
8. انتظر 2-3 دقائق حتى يكتمل البناء

**النتيجة:** ستحصل على رابط مثل: `https://quran-app-xyz.vercel.app`

### 4️⃣ ربط الدومين من Hostinger

#### أ. إضافة الدومين في Vercel

1. في Vercel، اذهب إلى **Project Settings**
2. اضغط على **"Domains"** من القائمة الجانبية
3. أدخل الدومين الخاص بك (مثال: `quran.yourdomain.com` أو `yourdomain.com`)
4. اضغط **"Add"**
5. Vercel سيعطيك إعدادات DNS المطلوبة

**مثال على الإعدادات التي سيعطيك إياها Vercel:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

#### ب. إعداد DNS في Hostinger

1. اذهب إلى [hpanel.hostinger.com](https://hpanel.hostinger.com)
2. اضغط على **"Domains"** من القائمة الجانبية
3. اختر الدومين الخاص بك
4. اضغط على **"DNS / Nameservers"**
5. أضف السجلات التالية:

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

6. احفظ التغييرات

#### ج. الانتظار والتحقق

- انتظر 5-30 دقيقة حتى تنتشر التغييرات
- Vercel سيتحقق تلقائياً من الإعدادات
- عندما يظهر ✅ بجانب الدومين في Vercel، يعني أنه جاهز!
- يمكنك التحقق من الانتشار على [whatsmydns.net](https://whatsmydns.net)

---

## الطريقة البديلة: الاستضافة مباشرة على Hostinger

إذا كنت تفضل الاستضافة مباشرة على Hostinger:

### المتطلبات:
- استضافة Hostinger مع Node.js
- وصول إلى Terminal/SSH

### الخطوات:

#### 1. بناء المشروع محلياً

```bash
cd my-quran-app
npm run build
```

#### 2. رفع الملفات إلى Hostinger

**الملفات المطلوبة:**
- مجلد `.next` (كامل)
- مجلد `public` (كامل)
- ملف `package.json`
- ملف `next.config.ts`
- ملف `tsconfig.json`
- ملف `postcss.config.mjs`
- ملف `eslint.config.mjs`

**استخدم File Manager أو FTP:**
1. اذهب إلى **File Manager** في Hostinger
2. ارفع الملفات إلى مجلد `public_html` أو مجلد مخصص

#### 3. تثبيت Node.js على Hostinger

1. اذهب إلى **Advanced** → **Node.js**
2. اختر **Node.js Version** (18 أو أحدث)
3. اضغط **"Create Application"**
4. حدد المجلد الذي رفعت فيه الملفات
5. حدد **Application Root** كالمجلد نفسه
6. حدد **Application URL** (مثال: `yourdomain.com`)

#### 4. تثبيت المكتبات وتشغيل الموقع

```bash
# في Terminal الخاص بـ Hostinger
cd /path/to/your/app
npm install --production
npm start
```

#### 5. إعداد PM2 (لإبقاء الموقع يعمل دائماً)

```bash
npm install -g pm2
pm2 start npm --name "quran-app" -- start
pm2 save
pm2 startup
```

#### 6. إعداد Nginx (إن احتجت)

قد تحتاج إلى إعداد Nginx للربط مع الدومين. راجع دعم Hostinger للمساعدة.

---

## اختبار الموقع بعد الرفع

### التحقق من:
- [ ] الموقع يفتح على الرابط الجديد
- [ ] جميع الصفحات تعمل
- [ ] البحث والتصفية تعمل
- [ ] مشغل الصوت يعمل
- [ ] التصميم متجاوب على الهاتف
- [ ] SSL يعمل (https://)
- [ ] لا توجد أخطاء في Console

---

## تحديث الموقع لاحقاً

### إذا استخدمت Vercel:
```bash
# في مجلد المشروع
git add .
git commit -m "Update description"
git push
```
Vercel سيحدث الموقع تلقائياً خلال دقائق!

### إذا استخدمت الاستضافة المباشرة:
```bash
# بناء محلياً
npm run build

# رفع الملفات الجديدة
# ثم إعادة تشغيل
pm2 restart quran-app
```

---

## حل المشاكل الشائعة

### المشكلة: الموقع لا يفتح
- تحقق من إعدادات DNS
- انتظر وقتاً كافياً للانتشار (حتى 48 ساعة)
- تحقق من أن Vercel يظهر ✅ بجانب الدومين

### المشكلة: أخطاء في البناء
- تحقق من أن جميع المكتبات محدثة: `npm install`
- تحقق من الأخطاء في Console في Vercel
- تأكد من أن Node.js version صحيح

### المشكلة: الصوت لا يعمل
- تحقق من أن API Routes تعمل
- تحقق من CORS settings
- تأكد من أن `/api/reciters` يعمل

---

## نصائح مهمة

1. **استخدم Subdomain:** استخدم `quran.yourdomain.com` بدلاً من الدومين الرئيسي
2. **SSL:** Vercel يوفر SSL مجانياً تلقائياً
3. **النسخ الاحتياطي:** احتفظ بنسخة من المشروع على GitHub
4. **المراقبة:** راقب إحصائيات Vercel للأداء

---

## الدعم

إذا واجهت مشاكل:
1. راجع ملفات Log في Vercel
2. تحقق من إعدادات DNS في Hostinger
3. راجع [وثائق Vercel](https://vercel.com/docs)
4. راجع [دعم Hostinger](https://www.hostinger.com/contact)

---

## التوصية النهائية

**نوصي بشدة باستخدام Vercel + ربط الدومين من Hostinger** لأنه:
- ✅ أسهل في الإعداد
- ✅ مجاني تماماً
- ✅ SSL تلقائي
- ✅ أداء عالي
- ✅ تحديثات تلقائية
- ✅ لا تحتاج إدارة خادم

---

**جاهز للرفع! 🎉**

اتبع الخطوات أعلاه وستحصل على موقعك على الإنترنت خلال دقائق!

