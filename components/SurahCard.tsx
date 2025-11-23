import Link from "next/link";
import { Surah } from "@/lib/api";
import { toArabicNumerals } from "@/lib/utils";

export function SurahCard({ surah }: { surah: Surah }) {
  const revelationPlaceAr =
    surah.revelation_place === "makkah" ? "مكية" : "مدنية";
  const revelationPlaceEn =
    surah.revelation_place === "makkah" ? "Makkah" : "Madinah";

  return (
    <Link
      href={`/surah/${surah.id}`}
      className="group relative overflow-hidden islamic-frame decorative-corner p-6 transition-all duration-300 hover:scale-105 hover:bg-slate-700/70 hover:islamic-glow"
    >
      {/* Islamic Pattern Overlay */}
      <div className="absolute inset-0 islamic-pattern opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 via-transparent to-amber-500/0 opacity-0 transition-opacity duration-300 group-hover:opacity-10" />

      {/* Content */}
      <div className="relative z-10">
        {/* Surah Number */}
        <div className="mb-3 flex items-center justify-between">
          <div className="flex flex-col items-start gap-0.5">
            <span className="arabic-text text-xs font-medium text-slate-400" dir="rtl">
              {toArabicNumerals(surah.verses_count)} آية
            </span>
            <span className="text-xs font-medium text-slate-400">
              {surah.verses_count} verses
            </span>
          </div>
          <span className="arabic-text text-2xl font-bold text-amber-400" dir="rtl">
            {toArabicNumerals(surah.id)}
          </span>
        </div>

        {/* Arabic Name */}
        <h2 className="arabic-text mb-2 text-right text-2xl font-medium leading-relaxed text-white" dir="rtl">
          {surah.name_arabic}
        </h2>

        {/* English Name */}
        <h3 className="text-right text-sm font-semibold text-slate-300">
          {surah.name_simple}
        </h3>

        {/* Translated Name */}
        {surah.translated_name?.name && (
          <p className="mt-1 text-right text-xs text-slate-400">
            {surah.translated_name.name}
          </p>
        )}

        {/* Revelation Place Badge - Bilingual */}
        <div className="mt-3 flex items-center justify-end gap-2">
          <span
            className={`arabic-text rounded-full px-2 py-1 text-xs font-medium ${
              surah.revelation_place === "makkah"
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-blue-500/20 text-blue-300"
            }`}
            dir="rtl"
          >
            {revelationPlaceAr}
          </span>
          <span
            className={`rounded-full px-2 py-1 text-xs font-medium ${
              surah.revelation_place === "makkah"
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-blue-500/20 text-blue-300"
            }`}
          >
            {revelationPlaceEn}
          </span>
        </div>
      </div>

      {/* Hover effect border */}
      <div className="absolute inset-0 rounded-xl border border-slate-700/50 opacity-0 transition-opacity duration-300 group-hover:border-amber-500/30 group-hover:opacity-100" />
    </Link>
  );
}

