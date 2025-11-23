"use client";

import { useState, useEffect, useRef } from "react";
import { getReciterAudioUrl, Reciter } from "@/lib/api";

export function DedicationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [reciters, setReciters] = useState<Reciter[]>([]);
  const [selectedReciter, setSelectedReciter] = useState<Reciter | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingReciters, setIsLoadingReciters] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Check if modal was shown today
    const today = new Date().toDateString();
    const lastShownDate = localStorage.getItem("dedicationModalLastShown");
    
    // Show modal if it hasn't been shown today
    if (lastShownDate !== today) {
      setIsOpen(true);
    }

    // Fetch reciters for Al-Fatiha
    setIsLoadingReciters(true);
    fetch("/api/reciters")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch reciters");
        }
        return res.json();
      })
      .then((data) => {
        const recitersData = data.reciters || data;
        setReciters(recitersData);
        
        // Find عبد الباسط عبد الصمد as default reciter
        const defaultReciterNames = [
          "عبد الباسط عبد الصمد",
          "عبد الباسط",
          "عبدالصمد",
          "Abdul Basit",
          "Abdul-Basit",
          "AbdulBasit",
          "Abd Al-Basit",
          "عبدالباسط"
        ];
        
        const defaultReciter = recitersData.find((reciter: Reciter) =>
          defaultReciterNames.some(name => 
            reciter.name.toLowerCase().includes(name.toLowerCase()) ||
            reciter.name.includes("عبد الباسط") ||
            reciter.name.includes("عبدالباسط") ||
            reciter.name.includes("Abdul Basit") ||
            reciter.name.includes("Abdul-Basit")
          )
        );
        
        // Set default reciter (المنشاوي) or first reciter as fallback
        const selectedReciter = defaultReciter || (recitersData.length > 0 ? recitersData[0] : null);
        
        if (selectedReciter) {
          setSelectedReciter(selectedReciter);
        }
        setIsLoadingReciters(false);
      })
      .catch((error) => {
        console.error("Error fetching reciters:", error);
        setIsLoadingReciters(false);
      });
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    // Save today's date so modal won't show again today
    const today = new Date().toDateString();
    localStorage.setItem("dedicationModalLastShown", today);
  };

  const handlePlayFatiha = () => {
    if (!selectedReciter || !selectedReciter.moshaf?.[0]) return;

    const moshaf = selectedReciter.moshaf[0];
    const audioUrl = getReciterAudioUrl(moshaf.server, 1); // Surah 1 is Al-Fatiha

    // Stop previous audio if playing
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    // Create audio element and play
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    
    audio.play();
    setIsPlaying(true);

    audio.onended = () => {
      setIsPlaying(false);
      audioRef.current = null;
    };

    audio.onerror = () => {
      setIsPlaying(false);
      audioRef.current = null;
      console.error("Error playing audio");
    };

    audio.onpause = () => {
      setIsPlaying(false);
    };
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      onTouchEnd={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      style={{ touchAction: 'manipulation' }}
    >
      <div 
        className="relative w-full max-w-3xl islamic-frame islamic-glow p-4 sm:p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        style={{ touchAction: 'manipulation' }}
      >
        {/* Islamic Pattern Background */}
        <div className="absolute inset-0 islamic-pattern opacity-30 rounded-2xl pointer-events-none"></div>
        <div className="absolute inset-0 geometric-pattern opacity-20 rounded-2xl pointer-events-none"></div>
        
        {/* Close Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleClose();
          }}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 rounded-full p-2 sm:p-3 text-slate-400 transition-colors hover:bg-slate-700/50 hover:text-white active:bg-slate-700/70 z-50"
          aria-label="Close"
          style={{ touchAction: 'manipulation', minWidth: '44px', minHeight: '44px', pointerEvents: 'auto' }}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Content */}
        <div className="text-center relative z-10">
          {/* Bismillah */}
          <div className="mb-4 sm:mb-6">
            <p
              className="arabic-text text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-slate-200 leading-relaxed"
              dir="rtl"
            >
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </p>
          </div>

          {/* Dedication Message */}
          <div
            className="arabic-text mb-6 sm:mb-8 space-y-3 sm:space-y-4 text-base sm:text-lg md:text-xl leading-relaxed text-slate-200"
            dir="rtl"
          >
            <p className="font-light">
              هذا العمل خالص لوجه الله تعالى، وصدقة جارية على روح
            </p>

            {/* Prominent Name */}
            <div className="my-4 sm:my-6">
              <p className="mb-2 text-sm sm:text-base font-light">المرحومة بإذن الله تعالى /</p>
              <span className="name-highlight inline-block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-amber-400">
              فايزه محمد حسن
              </span>
            </div>

            <p className="font-light">
              نسأل الله أن يتقبلها قبولاً حسناً، ويجعل القرآن نوراً لها في قبرها وشفيعاً لها يوم القيامة.
            </p>

            <p className="font-light">
              اللهم اغفر لها وارحمها، وعافها واعف عنها، وأكرم نزلها ووسع مدخلها.
            </p>

            <p className="font-light">
              اللهم اجعل قبرها روضة من رياض الجنة ولا تجعله حفرة من حفر النار.
            </p>

            <p className="mt-4 sm:mt-6 text-xl sm:text-2xl md:text-3xl font-medium text-amber-400">
              آمـــــــــين
            </p>

            <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-slate-300">
              فضلاً، لا تنسوها من صالح دعواتكم وإهدائها الفاتحة.
            </p>
          </div>

          {/* Reciter Selection and Play Button */}
          <div className="mt-6 sm:mt-8 space-y-4">
            {isLoadingReciters ? (
              <div className="flex items-center justify-center gap-2 text-slate-400">
                <svg
                  className="h-5 w-5 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span className="arabic-text text-sm" dir="rtl">
                  جاري التحميل...
                </span>
              </div>
            ) : reciters.length > 0 ? (
              <>
                <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                  <label className="text-xs sm:text-sm text-slate-400">
                    <span className="arabic-text" dir="rtl">
                      اختر القارئ:
                    </span>
                    <span className="ml-1">Select Reciter:</span>
                  </label>
                  <select
                    value={selectedReciter?.id || ""}
                    onChange={(e) => {
                      e.stopPropagation();
                      const reciter = reciters.find(
                        (r) => r.id === parseInt(e.target.value)
                      );
                      if (reciter) setSelectedReciter(reciter);
                    }}
                    onClick={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                    className="relative z-20 w-full sm:w-auto rounded-lg bg-slate-800 px-3 sm:px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    style={{ touchAction: 'manipulation', minHeight: '44px', pointerEvents: 'auto' }}
                  >
                    {reciters.map((reciter) => (
                      <option key={reciter.id} value={reciter.id}>
                        {reciter.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!isPlaying && selectedReciter) {
                      handlePlayFatiha();
                    }
                  }}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!isPlaying && selectedReciter) {
                      handlePlayFatiha();
                    }
                  }}
                  disabled={isPlaying || !selectedReciter}
                  className="group relative z-20 mx-auto flex items-center justify-center gap-2 sm:gap-3 rounded-full bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold text-white shadow-lg shadow-amber-500/25 transition-all duration-300 active:scale-95 hover:scale-105 hover:shadow-xl hover:shadow-amber-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:active:scale-100 w-full sm:w-auto"
                  style={{ touchAction: 'manipulation', minHeight: '48px', pointerEvents: 'auto', cursor: 'pointer' }}
                >
                  {isPlaying ? (
                    <>
                      <svg
                        className="h-6 w-6 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span className="arabic-text" dir="rtl">
                        جاري التشغيل...
                      </span>
                    </>
                  ) : (
                    <>
                      <svg
                        className="h-6 w-6"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      <span className="arabic-text" dir="rtl">
                        قراءة الفاتحة لها
                      </span>
                      <span>Play Al-Fatiha</span>
                    </>
                  )}
                </button>
              </>
            ) : (
              <p className="text-sm text-slate-400">
                <span className="arabic-text" dir="rtl">
                  تعذر تحميل القراء
                </span>
                <span className="mr-1">Unable to load reciters</span>
              </p>
            )}
          </div>

          {/* Close Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleClose();
            }}
            onTouchEnd={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleClose();
            }}
            className="relative z-20 mt-4 sm:mt-6 rounded-lg bg-slate-800/50 px-6 py-3 text-sm sm:text-base text-slate-300 transition-colors hover:bg-slate-700/70 active:bg-slate-700/80 w-full sm:w-auto"
            style={{ touchAction: 'manipulation', minHeight: '44px', pointerEvents: 'auto', cursor: 'pointer' }}
          >
            <span className="arabic-text" dir="rtl">
              الدخول للموقع
            </span>
            <span className="mr-2">Enter Website</span>
          </button>
        </div>
      </div>
    </div>
  );
}

