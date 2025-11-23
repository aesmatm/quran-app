import { fetchSurahs } from "@/lib/api";
import { SearchAndFilter } from "@/components/SearchAndFilter";
import { DedicationModal } from "@/components/DedicationModal";
import { toArabicNumerals } from "@/lib/utils";

export default async function Home() {
  const surahs = await fetchSurahs();

  return (
    <>
      <DedicationModal />
      <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 geometric-pattern overflow-hidden">
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 relative z-10">
        {/* Header - Bilingual */}
        <header className="mb-12 text-center">
          <div className="islamic-frame hover:islamic-glow inline-block mb-6 relative transition-all duration-300">
            {/* Decorative Elements */}
            <div className="absolute -top-2 -right-2 w-4 h-4 bg-amber-500/50 rounded-full blur-sm"></div>
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-amber-500/50 rounded-full blur-sm"></div>
            <div className="absolute top-1/2 -right-4 w-2 h-2 bg-amber-400 rounded-full"></div>
            <div className="absolute top-1/2 -left-4 w-2 h-2 bg-amber-400 rounded-full"></div>
            
            <h1 className="arabic-text mb-2 text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 sm:text-5xl md:text-6xl relative" style={{ textShadow: '0 0 20px rgba(251, 191, 36, 0.5), 0 0 40px rgba(251, 191, 36, 0.3), 0 0 60px rgba(251, 191, 36, 0.2)' }}>
              القرآن الكريم
            </h1>
            <p className="mb-2 text-xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 sm:text-2xl" style={{ textShadow: '0 0 15px rgba(251, 191, 36, 0.4), 0 0 30px rgba(251, 191, 36, 0.2)' }}>
              The Holy Quran
            </p>
          </div>
          <div className="mt-4 flex flex-col items-center gap-2 text-sm text-slate-400 sm:flex-row sm:justify-center">
            <span className="arabic-text" dir="rtl">
              {toArabicNumerals(surahs.length)} سورة
            </span>
            <span className="hidden sm:inline">•</span>
            <span>{surahs.length} Surahs</span>
            <span className="hidden sm:inline">•</span>
            <span className="arabic-text" dir="rtl">
              اختر سورة للبدء
            </span>
            <span className="hidden sm:inline">•</span>
            <span>Select a chapter to begin</span>
          </div>
        </header>

        {/* Search and Filter */}
        <SearchAndFilter surahs={surahs} />
      </div>
    </div>
    </>
  );
}
