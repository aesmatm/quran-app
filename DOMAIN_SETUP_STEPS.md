# خطوات ربط الدومين من Hostinger - خطوة بخطوة 📋

## الطريقة الموصى بها: Vercel + Hostinger Domain

### المرحلة 1: إطلاق الموقع على Vercel

#### الخطوة 1.1: رفع المشروع على GitHub

```bash
# في مجلد المشروع
cd my-quran-app

# إذا لم يكن git موجوداً
git init
git add .
git commit -m "Ready for deployment"

# ارفع على GitHub
# 1. اذهب إلى github.com وأنشئ repository جديد اسمه "quran-app"
# 2. ثم نفذ:
git remote add origin https://github.com/YOUR_USERNAME/quran-app.git
git branch -M main
git push -u origin main
```

#### الخطوة 1.2: الإطلاق على Vercel

1. اذهب إلى **[vercel.com](https://vercel.com)**
2. اضغط **"Sign Up"** (استخدم GitHub)
3. بعد التسجيل، اضغط **"Add New..."** → **"Project"**
4. اختر **"Import Git Repository"**
5. اختر المشروع `quran-app` من GitHub
6. اضغط **"Deploy"**
7. انتظر 2-3 دقائق
8. ستحصل على رابط مثل: `quran-app-abc123.vercel.app`

---

### المرحلة 2: ربط الدومين

#### الخطوة 2.1: إضافة الدومين في Vercel

1. في Vercel، اضغط على المشروع
2. اذهب إلى **Settings** (الإعدادات)
3. اضغط على **Domains** من القائمة الجانبية
4. في حقل **Domain**، أدخل الدومين:
   - للدومين الرئيسي: `yourdomain.com`
   - أو subdomain: `quran.yourdomain.com` (موصى به)
5. اضغط **Add**

#### الخطوة 2.2: الحصول على إعدادات DNS

بعد إضافة الدومين، Vercel سيعطيك إعدادات DNS المطلوبة. عادة ما تكون:

**للدومين الرئيسي (yourdomain.com):**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME  
Name: www
Value: cname.vercel-dns.com
```

**لـ Subdomain (quran.yourdomain.com):**
```
Type: CNAME
Name: quran
Value: cname.vercel-dns.com
```

---

### المرحلة 3: إعداد DNS في Hostinger

#### الخطوة 3.1: الدخول إلى إعدادات DNS

1. سجل الدخول إلى **[hpanel.hostinger.com](https://hpanel.hostinger.com)**
2. اضغط على **Domains** من القائمة
3. اختر الدومين الخاص بك
4. اضغط على **DNS / Nameservers**

#### الخطوة 3.2: إضافة السجلات

**إذا استخدمت subdomain (quran.yourdomain.com):**

1. اضغط **"Add Record"** أو **"إضافة سجل"**
2. اختر **Type: CNAME**
3. في **Name** أو **Host**: أدخل `quran`
4. في **Value** أو **Points to**: أدخل `cname.vercel-dns.com`
5. **TTL**: اتركه افتراضي أو `3600`
6. اضغط **Save** أو **حفظ**

**إذا استخدمت الدومين الرئيسي (yourdomain.com):**

1. أضف سجل A:
   - **Type**: A
   - **Name**: `@` أو اتركه فارغاً
   - **Value**: `76.76.21.21`
   - اضغط **Save**

2. أضف سجل CNAME:
   - **Type**: CNAME
   - **Name**: `www`
   - **Value**: `cname.vercel-dns.com`
   - اضغط **Save**

#### الخطوة 3.3: الانتظار

- انتظر **5-30 دقيقة** حتى تنتشر التغييرات
- يمكنك التحقق من الانتشار على [whatsmydns.net](https://whatsmydns.net)

---

### المرحلة 4: التحقق من الربط

1. ارجع إلى Vercel → Settings → Domains
2. ستجد:
   - ✅ **Valid Configuration** = جاهز!
   - ⏳ **Pending** = ما زال ينتظر الانتشار
   - ❌ **Invalid Configuration** = تحقق من الإعدادات

2. افتح الدومين في المتصفح:
   - `https://yourdomain.com` أو
   - `https://quran.yourdomain.com`
   - يجب أن يعمل الموقع!

---

## ملاحظات مهمة

### ✅ نصائح:

1. **استخدم Subdomain**: `quran.yourdomain.com` أسهل وأفضل
2. **SSL مجاني**: Vercel يوفر HTTPS تلقائياً
3. **الانتظار**: DNS changes قد تستغرق وقتاً
4. **التحقق**: استخدم whatsmydns.net للتحقق

### ⚠️ مشاكل شائعة:

**المشكلة**: الدومين لا يعمل بعد 30 دقيقة
**الحل**: 
- تحقق من DNS records في Hostinger
- تأكد من القيم صحيحة
- انتظر أكثر (قد يستغرق حتى 48 ساعة)

**المشكلة**: Vercel يقول "Invalid Configuration"
**الحل**:
- تحقق من أن DNS records صحيحة
- تأكد من أن القيم مطابقة تماماً لما طلبه Vercel
- انتظر وقتاً كافياً

---

## البديل: استخدام Netlify

إذا أردت استخدام Netlify بدلاً من Vercel:

### إعدادات DNS في Hostinger:

```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: your-app.netlify.app
```

---

## النتيجة النهائية

بعد اكتمال الخطوات:
- ✅ الموقع يعمل على الدومين الخاص بك
- ✅ HTTPS مجاني تلقائياً
- ✅ تحديثات تلقائية عند كل push
- ✅ أداء عالي وسريع

---

**جاهز للربط! 🎉**

