import { notFound } from "next/navigation";
import Link from "next/link";
import { fetchSurahs, getSurahText } from "@/lib/api";
import { Surah } from "@/lib/api";
import { AudioPlayer } from "@/components/AudioPlayer";
import { VerseHighlightProvider } from "@/components/VerseHighlight";
import { VerseCard } from "@/components/VerseCard";
import { toArabicNumerals } from "@/lib/utils";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const surahs = await fetchSurahs();
  return surahs.map((surah) => ({
    id: surah.id.toString(),
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const surahId = parseInt(id);
  
  if (isNaN(surahId) || surahId < 1 || surahId > 114) {
    return {
      title: "Surah Not Found",
    };
  }

  try {
    const surahs = await fetchSurahs();
    const surah = surahs.find((s) => s.id === surahId);
    
    if (!surah) {
      return {
        title: "Surah Not Found",
      };
    }

    const dedicationText = `هذا العمل خالص لوجه الله تعالى، وصدقة جارية على روح المرحومة بإذن الله تعالى / فايزه محمد حسن. نسأل الله أن يتقبلها قبولاً حسناً، ويجعل القرآن نوراً لها في قبرها وشفيعاً لها يوم القيامة. اللهم اغفر لها وارحمها، وعافها واعف عنها، وأكرم نزلها ووسع مدخلها. اللهم اجعل قبرها روضة من رياض الجنة ولا تجعله حفرة من حفر النار. آمـــــــــين. فضلاً، لا تنسوها من صالح دعواتكم وإهدائها الفاتحة.`;

    return {
      title: `${surah.name_arabic} - ${surah.name_simple} | القرآن الكريم`,
      description: `${dedicationText} اقرأ سورة ${surah.name_simple} (${surah.name_arabic}) - ${surah.verses_count} آية`,
      keywords: [
        `سورة ${surah.name_arabic}`,
        `Surah ${surah.name_simple}`,
        `${surah.name_simple}`,
        "القرآن الكريم",
        "Quran",
        "فايزه محمد حسن",
        "صدقة جارية"
      ],
      openGraph: {
        title: `${surah.name_arabic} - ${surah.name_simple} | القرآن الكريم`,
        description: `${dedicationText} اقرأ سورة ${surah.name_simple} (${surah.name_arabic})`,
        type: "website",
        locale: "ar",
      },
      twitter: {
        card: "summary_large_image",
        title: `${surah.name_arabic} - ${surah.name_simple}`,
        description: `${dedicationText} اقرأ سورة ${surah.name_simple}`,
      },
    };
  } catch {
    return {
      title: "Surah Not Found",
    };
  }
}

export default async function SurahPage({ params }: PageProps) {
  const { id } = await params;
  const surahId = parseInt(id);

  // Validate surah ID
  if (isNaN(surahId) || surahId < 1 || surahId > 114) {
    notFound();
  }

  try {
    // Fetch surah info and verses in parallel
    const [surahs, verses] = await Promise.all([
      fetchSurahs(),
      getSurahText(surahId),
    ]);

    const surah = surahs.find((s) => s.id === surahId);

    if (!surah) {
      notFound();
    }

    const revelationPlaceAr =
      surah.revelation_place === "makkah" ? "مكية" : "مدنية";
    const revelationPlaceEn =
      surah.revelation_place === "makkah" ? "Makkah" : "Madinah";

    return (
      <VerseHighlightProvider>
        <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 geometric-pattern overflow-hidden">
          <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 relative z-10 pb-32">
          {/* Back Button */}
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-amber-400"
          >
            <span className="arabic-text" dir="rtl">
              العودة للقائمة
            </span>
            <span>Back to List</span>
            <svg
              className="h-5 w-5 rotate-180"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>

          {/* Surah Header */}
          <header className="mb-8 text-center">
            <div className="islamic-frame hover:islamic-glow inline-block mb-6 relative transition-all duration-300">
              {/* Decorative Elements */}
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-amber-500/50 rounded-full blur-sm"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-amber-500/50 rounded-full blur-sm"></div>
              <div className="absolute top-1/2 -right-4 w-2 h-2 bg-amber-400 rounded-full"></div>
              <div className="absolute top-1/2 -left-4 w-2 h-2 bg-amber-400 rounded-full"></div>
              
              <div className="mb-4">
                <span className="arabic-text text-4xl font-bold text-amber-400 sm:text-5xl islamic-pulse" dir="rtl">
                  {toArabicNumerals(surah.id)}
                </span>
              </div>
              <h1 className="arabic-text mb-2 text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 sm:text-5xl md:text-6xl" dir="rtl" style={{ textShadow: '0 0 20px rgba(251, 191, 36, 0.5), 0 0 40px rgba(251, 191, 36, 0.3), 0 0 60px rgba(251, 191, 36, 0.2)' }}>
                {surah.name_arabic}
              </h1>
              <h2 className="mb-4 text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 sm:text-3xl" style={{ textShadow: '0 0 15px rgba(251, 191, 36, 0.4), 0 0 30px rgba(251, 191, 36, 0.2)' }}>
                {surah.name_simple}
              </h2>
            </div>
            {surah.translated_name?.name && (
              <p className="mb-4 text-lg text-slate-400">
                {surah.translated_name.name}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
              <span className="arabic-text" dir="rtl">
                {toArabicNumerals(surah.verses_count)} آية
              </span>
              <span>{surah.verses_count} verses</span>
              <span>•</span>
              <span className="arabic-text" dir="rtl">{revelationPlaceAr}</span>
              <span>{revelationPlaceEn}</span>
            </div>
          </header>

          {/* Bismillah */}
          {surah.bismillah_pre && (
            <div className="mb-8 text-center">
              <div className="islamic-frame hover:islamic-glow inline-block p-6 relative transition-all duration-300">
                {/* Decorative Elements */}
                <div className="absolute -top-2 -right-2 w-3 h-3 bg-amber-500/40 rounded-full blur-sm"></div>
                <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-amber-500/40 rounded-full blur-sm"></div>
                
                <p className="quranic-text text-5xl font-light text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300 sm:text-6xl md:text-7xl lg:text-8xl" dir="rtl" style={{ 
                  textShadow: '0 0 20px rgba(251, 191, 36, 0.5), 0 0 40px rgba(251, 191, 36, 0.3)',
                  fontFamily: "'Amiri', var(--font-amiri-quran), var(--font-amiri), serif",
                  fontWeight: 400,
                  fontSize: 'clamp(2rem, 6vw, 5rem)',
                }}>
                  بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
                </p>
              </div>
            </div>
          )}

          {/* Verses - Displayed inline */}
          <div className="mx-auto max-w-7xl">
            <div className="quranic-text text-right text-4xl leading-relaxed sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white p-8 rounded-xl bg-slate-900/30 islamic-frame" style={{ fontSize: 'clamp(1.75rem, 5vw, 4rem)' }}>
              {verses.map((verse) => (
                <VerseCard key={verse.id} verse={verse} />
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-12 mb-24 flex items-center justify-between">
            {surahId < 114 && (
              <Link
                href={`/surah/${surahId + 1}`}
                className="flex items-center gap-2 rounded-lg bg-slate-800/50 px-4 py-2 text-slate-300 transition-colors hover:bg-slate-700/70 hover:text-amber-400"
              >
                <span className="arabic-text" dir="rtl">
                  السورة التالية
                </span>
                <span>Next</span>
                <svg
                  className="h-5 w-5 rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            )}
            {surahId > 1 && (
              <Link
                href={`/surah/${surahId - 1}`}
                className="mr-auto flex items-center gap-2 rounded-lg bg-slate-800/50 px-4 py-2 text-slate-300 transition-colors hover:bg-slate-700/70 hover:text-amber-400"
              >
                <svg
                  className="h-5 w-5 rotate-180"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                <span className="arabic-text" dir="rtl">
                  السورة السابقة
                </span>
                <span>Previous</span>
              </Link>
            )}
          </div>
        </div>

          {/* Audio Player */}
          <AudioPlayer surahId={surahId} totalVerses={surah.verses_count} />
        </div>
      </VerseHighlightProvider>
    );
  } catch (error) {
    console.error("Error loading surah:", error);
    notFound();
  }
}

