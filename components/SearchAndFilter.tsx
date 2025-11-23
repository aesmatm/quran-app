"use client";

import { useState, useMemo } from "react";
import { Surah } from "@/lib/api";
import { SurahCard } from "./SurahCard";

interface SearchAndFilterProps {
  surahs: Surah[];
}

export function SearchAndFilter({ surahs }: SearchAndFilterProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPlace, setFilterPlace] = useState<"all" | "makkah" | "madinah">("all");

  const filteredSurahs = useMemo(() => {
    let filtered = surahs;

    // Filter by revelation place
    if (filterPlace !== "all") {
      filtered = filtered.filter(
        (surah) => surah.revelation_place === filterPlace
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (surah) =>
          surah.name_simple.toLowerCase().includes(query) ||
          surah.name_arabic.includes(query) ||
          surah.name_complex.toLowerCase().includes(query) ||
          surah.translated_name?.name.toLowerCase().includes(query) ||
          surah.id.toString() === query
      );
    }

    return filtered;
  }, [surahs, searchQuery, filterPlace]);

  return (
    <div className="mb-8 space-y-4">
      {/* Search Bar */}
      <div className="relative islamic-frame hover:islamic-glow transition-all duration-300">
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg
            className="h-5 w-5 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          type="text"
          placeholder="ابحث عن سورة... / Search for a surah..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg bg-slate-800/50 px-4 py-3 pr-10 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-slate-800"
          dir="rtl"
        />
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="arabic-text text-sm text-slate-400" dir="rtl">
          التصفية:
        </span>
        <span className="text-sm text-slate-400">Filter:</span>
        <button
          onClick={() => setFilterPlace("all")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            filterPlace === "all"
              ? "bg-amber-500 text-white"
              : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/70"
          }`}
        >
          <span className="arabic-text" dir="rtl">
            الكل
          </span>
          <span className="mr-1">All</span>
        </button>
        <button
          onClick={() => setFilterPlace("makkah")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            filterPlace === "makkah"
              ? "bg-emerald-500 text-white"
              : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/70"
          }`}
        >
          <span className="arabic-text" dir="rtl">
            مكية
          </span>
          <span className="mr-1">Makkah</span>
        </button>
        <button
          onClick={() => setFilterPlace("madinah")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            filterPlace === "madinah"
              ? "bg-blue-500 text-white"
              : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/70"
          }`}
        >
          <span className="arabic-text" dir="rtl">
            مدنية
          </span>
          <span className="mr-1">Madinah</span>
        </button>
        <span className="mr-auto text-sm text-slate-400">
          <span className="arabic-text" dir="rtl">
            {filteredSurahs.length} من {surahs.length}
          </span>
          <span className="mr-1">
            {filteredSurahs.length} of {surahs.length}
          </span>
        </span>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {filteredSurahs.length > 0 ? (
          filteredSurahs.map((surah) => (
            <SurahCard key={surah.id} surah={surah} />
          ))
        ) : (
          <div className="col-span-full py-12 text-center">
            <p className="arabic-text text-xl text-slate-400" dir="rtl">
              لم يتم العثور على نتائج
            </p>
            <p className="mt-2 text-xl text-slate-400">
              No results found
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

