"use client";

import { useState, useEffect, useRef } from "react";
import { getReciterAudioUrl, Reciter } from "@/lib/api";
import { useVerseHighlight } from "./VerseHighlight";

interface AudioPlayerProps {
  surahId: number;
  totalVerses?: number;
}

export function AudioPlayer({ surahId, totalVerses = 286 }: AudioPlayerProps) {
  const { 
    currentVerse,
    setCurrentVerse, 
    setIsPlaying: setHighlightPlaying,
    setCurrentWordIndex,
    currentVerseWords
  } = useVerseHighlight();
  const [reciters, setReciters] = useState<Reciter[]>([]);
  const [selectedReciter, setSelectedReciter] = useState<Reciter | null>(null);
  const [audioUrl, setAudioUrl] = useState<string>("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setIsLoading(true);
    // Fetch reciters from our API route (proxy) to avoid CORS issues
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
          const moshaf = selectedReciter.moshaf?.[0];
          if (moshaf) {
            setAudioUrl(getReciterAudioUrl(moshaf.server, surahId));
          }
        }
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching reciters:", error);
        // Set empty array to prevent errors
        setReciters([]);
        setIsLoading(false);
      });
  }, [surahId]);

  useEffect(() => {
    // Update audio URL when reciter or surah changes
    if (selectedReciter && selectedReciter.moshaf?.[0]) {
      const moshaf = selectedReciter.moshaf[0];
      setAudioUrl(getReciterAudioUrl(moshaf.server, surahId));
    }
  }, [selectedReciter, surahId]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      const time = audio.currentTime;
      setCurrentTime(time);
      
      // Estimate current verse based on time
      // Simple estimation: assume verses are evenly distributed
      // In production, you'd use actual verse timing data from API
      if (duration > 0 && isPlaying && duration > 0) {
        const progress = Math.min(time / duration, 1);
        // Estimate verse number based on progress
        // This is approximate - for accurate tracking, use verse timing API
        const estimatedVerse = Math.max(1, Math.min(Math.ceil(progress * totalVerses), totalVerses));
        setCurrentVerse(estimatedVerse);
        
        // Estimate current word index within the verse
        if (currentVerseWords.length > 0 && estimatedVerse === currentVerse) {
          // Calculate word progress within current verse
          // Each verse gets equal time, so calculate progress within that verse
          const verseStartProgress = (estimatedVerse - 1) / totalVerses;
          const verseEndProgress = estimatedVerse / totalVerses;
          const verseProgress = (progress - verseStartProgress) / (verseEndProgress - verseStartProgress);
          const estimatedWordIndex = Math.min(
            Math.max(0, Math.floor(verseProgress * currentVerseWords.length)),
            currentVerseWords.length - 1
          );
          setCurrentWordIndex(estimatedWordIndex);
        } else {
          setCurrentWordIndex(null);
        }
      }
    };
    
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      setIsPlaying(false);
      setHighlightPlaying(false);
      setCurrentVerse(null);
      setCurrentWordIndex(null);
    };
    const handleLoadStart = () => setIsLoading(true);
    const handleCanPlay = () => setIsLoading(false);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("loadstart", handleLoadStart);
    audio.addEventListener("canplay", handleCanPlay);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("loadstart", handleLoadStart);
      audio.removeEventListener("canplay", handleCanPlay);
    };
  }, [audioUrl, duration, isPlaying, setCurrentVerse, setHighlightPlaying, setCurrentWordIndex, currentVerseWords]);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setHighlightPlaying(false);
      setCurrentVerse(null);
      setCurrentWordIndex(null);
    } else {
      audio.play();
      setIsPlaying(true);
      setHighlightPlaying(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newTime = parseFloat(e.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleReciterChange = (reciterId: number) => {
    const reciter = reciters.find((r) => r.id === reciterId);
    if (reciter) {
      setSelectedReciter(reciter);
      setIsPlaying(false);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  };

  // Show loading state while fetching reciters
  if (isLoading || reciters.length === 0) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-t-2 border-amber-500/30 islamic-glow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-3 text-slate-400">
            {isLoading ? (
              <>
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
                  جاري تحميل القراء...
                </span>
                <span className="text-sm">Loading reciters...</span>
              </>
            ) : (
              <span className="text-sm text-slate-500">
                <span className="arabic-text" dir="rtl">
                  تعذر تحميل القراء
                </span>
                <span className="mr-1">Unable to load reciters</span>
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-t-2 border-amber-500/30 islamic-glow">
      {/* Islamic Pattern Overlay */}
      <div className="absolute inset-0 islamic-pattern opacity-10"></div>
      
      <div className="container mx-auto px-4 py-4 relative z-10">
        {/* Reciter Selector */}
        <div className="mb-3 flex items-center gap-3">
          <label className="text-sm text-slate-400">
            <span className="arabic-text" dir="rtl">
              القارئ:
            </span>
            <span className="ml-1">Reciter:</span>
          </label>
          <select
            value={selectedReciter?.id || ""}
            onChange={(e) => handleReciterChange(parseInt(e.target.value))}
            className="flex-1 rounded-lg bg-slate-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            {reciters.map((reciter) => (
              <option key={reciter.id} value={reciter.id}>
                {reciter.name}
              </option>
            ))}
          </select>
        </div>

        {/* Audio Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={togglePlayPause}
            disabled={!audioUrl || isLoading}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-white transition-colors hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isLoading ? (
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
            ) : isPlaying ? (
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Progress Bar */}
          <div className="flex flex-1 items-center gap-3">
            <span className="text-xs text-slate-400">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleSeek}
              className="h-2 flex-1 cursor-pointer appearance-none rounded-lg bg-slate-700 accent-amber-500"
            />
            <span className="text-xs text-slate-400">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Hidden Audio Element */}
        <audio ref={audioRef} src={audioUrl} preload="metadata" />
      </div>
    </div>
  );
}

