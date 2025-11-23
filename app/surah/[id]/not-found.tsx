import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="text-center">
        <h1 className="mb-4 text-6xl font-bold text-white">404</h1>
        <h2 className="arabic-text mb-4 text-3xl font-semibold text-slate-300" dir="rtl">
          السورة غير موجودة
        </h2>
        <p className="mb-8 text-xl text-slate-400">
          Surah Not Found
        </p>
        <Link
          href="/"
          className="inline-block rounded-lg bg-amber-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-amber-600"
        >
          <span className="arabic-text" dir="rtl">
            العودة للصفحة الرئيسية
          </span>
          <span className="ml-2">Back to Home</span>
        </Link>
      </div>
    </div>
  );
}

