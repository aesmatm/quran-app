"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console or error reporting service
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
      <div className="text-center">
        <h1 className="mb-4 text-6xl font-bold text-red-400">⚠️</h1>
        <h2 className="arabic-text mb-4 text-3xl font-semibold text-white" dir="rtl">
          حدث خطأ ما
        </h2>
        <p className="mb-2 text-xl text-slate-300">
          Something went wrong!
        </p>
        <p className="mb-8 text-slate-400">
          {error.message || "An unexpected error occurred"}
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <button
            onClick={reset}
            className="rounded-lg bg-amber-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-amber-600"
          >
            <span className="arabic-text" dir="rtl">
              إعادة المحاولة
            </span>
            <span className="ml-2">Try Again</span>
          </button>
          <Link
            href="/"
            className="rounded-lg bg-slate-800 px-6 py-3 font-semibold text-slate-300 transition-colors hover:bg-slate-700"
          >
            <span className="arabic-text" dir="rtl">
              العودة للصفحة الرئيسية
            </span>
            <span className="ml-2">Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

