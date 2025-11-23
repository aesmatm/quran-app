# دليل الإطلاق السريع 🚀

## الطريقة الأسرع: Vercel (5 دقائق)

### الخطوة 1: رفع المشروع على GitHub

```bash
# افتح Terminal في مجلد المشروع
cd my-quran-app

# إذا لم يكن git موجوداً
git init
git add .
git commit -m "First commit"

# ارفع على GitHub
# 1. اذهب إلى github.com وأنشئ repository جديد
# 2. ثم نفذ:
git remote add origin https://github.com/YOUR_USERNAME/quran-app.git
git branch -M main
git push -u origin main
```

### الخطوة 2: الإطلاق على Vercel

1. اذهب إلى **[vercel.com](https://vercel.com)**
2. اضغط **"Sign Up"** (يمكن استخدام GitHub)
3. بعد التسجيل، اضغط **"New Project"**
4. اختر **"Import Git Repository"**
5. اختر المشروع من GitHub
6. اضغط **"Deploy"**
7. انتظر 2-3 دقائق
8. **جاهز!** 🎉

### النتيجة:
ستحصل على رابط مثل: `https://quran-app-xyz.vercel.app`

---

## طريقة بديلة: Netlify

1. اذهب إلى **[netlify.com](https://netlify.com)**
2. سجل حساب جديد
3. اضغط **"New site from Git"**
4. اختر GitHub والمشروع
5. Build command: `npm run build`
6. Publish directory: `.next`
7. اضغط **"Deploy"**

---

## ملاحظات مهمة

✅ **لا تحتاج أي إعدادات إضافية** - الموقع جاهز تماماً
✅ **SSL مجاني تلقائياً** - رابط HTTPS آمن
✅ **تحديثات تلقائية** - كل push جديد يحدث الموقع تلقائياً

---

## بعد الإطلاق

1. **اختبر الموقع** على الرابط الجديد
2. **شارك الرابط** مع من تريد
3. **أضف نطاق مخصص** (اختياري) من إعدادات المشروع

---

**جاهز للإطلاق الآن! 🎊**

