# حل مشكلة Git Remote 🔧

## المشكلة:
```
remote: Repository not found.
fatal: repository 'https://github.com/YOUR_USERNAME/quran-app.git/' not found
```

## الحل:

### الخطوة 1: إنشاء مستودع جديد على GitHub

1. اذهب إلى [github.com](https://github.com)
2. اضغط على **"+"** في الأعلى → **"New repository"**
3. أدخل اسم المشروع (مثال: `quran-app` أو `fquraan`)
4. اختر **Public** أو **Private**
5. **لا** تضع علامة على "Initialize with README"
6. اضغط **"Create repository"**

### الخطوة 2: نسخ رابط المستودع

بعد إنشاء المستودع، GitHub سيعطيك رابط مثل:
```
https://github.com/YOUR_ACTUAL_USERNAME/quran-app.git
```

انسخ هذا الرابط (استبدل `YOUR_ACTUAL_USERNAME` باسم المستخدم الحقيقي)

### الخطوة 3: تحديث Remote في Git

افتح Terminal في مجلد المشروع (`my-quran-app`) ونفذ:

```bash
# إزالة الـ remote القديم
git remote remove origin

# إضافة الـ remote الجديد (استبدل الرابط بالرابط الصحيح)
git remote add origin https://github.com/YOUR_ACTUAL_USERNAME/quran-app.git

# التحقق من الـ remote
git remote -v
```

### الخطوة 4: حفظ التغييرات ورفع الملفات

```bash
# إضافة جميع الملفات
git add .

# عمل Commit
git commit -m "Initial commit - Quran App ready for deployment"

# رفع الملفات
git push -u origin main
```

إذا طُلب منك اسم المستخدم وكلمة المرور:
- **Username:** اسم المستخدم على GitHub
- **Password:** Personal Access Token (ليس كلمة المرور العادية)
  - لإنشاء Token: GitHub → Settings → Developer settings → Personal access tokens → Generate new token (classic)
  - اختر الصلاحيات: `repo` (كامل)
  - انسخ الـ Token واستخدمه ككلمة مرور

---

## مثال عملي:

إذا كان اسم المستخدم على GitHub هو `ahmed123` والمستودع اسمه `quran-app`:

```bash
git remote remove origin
git remote add origin https://github.com/ahmed123/quran-app.git
git remote -v
git add .
git commit -m "Initial commit"
git push -u origin main
```

---

## إذا كان المستودع موجوداً بالفعل:

إذا كان لديك مستودع موجود بالفعل على GitHub:

```bash
# فقط حدث الرابط
git remote set-url origin https://github.com/YOUR_ACTUAL_USERNAME/REPO_NAME.git

# ثم ارفع الملفات
git add .
git commit -m "Update files"
git push -u origin main
```

---

## ملاحظات مهمة:

1. **Personal Access Token:** GitHub لا يقبل كلمات المرور العادية، يجب استخدام Token
2. **اسم المستخدم:** تأكد من استخدام اسم المستخدم الصحيح (ليس YOUR_USERNAME)
3. **اسم المستودع:** تأكد من أن اسم المستودع يطابق ما أنشأته على GitHub

---

**بعد حل المشكلة، يمكنك متابعة الخطوات في `DEPLOY_STEPS.md` لإطلاق الموقع على Vercel! 🚀**

