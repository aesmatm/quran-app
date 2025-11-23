"use client";

import { useEffect, useRef, useState } from "react";
import { Verse } from "@/lib/api";
import { useVerseHighlight } from "./VerseHighlight";
import { toArabicNumerals } from "@/lib/utils";

interface VerseCardProps {
  verse: Verse;
}

export function VerseCard({ verse }: VerseCardProps) {
  const { currentVerse, isPlaying, currentWordIndex, currentVerseWords, setCurrentVerseWords } = useVerseHighlight();
  const isCurrentVerse = currentVerse === verse.verse_number && isPlaying;
  const verseRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [words, setWords] = useState<string[]>([]);
  
  // Debug: Log verse data
  if (typeof window !== 'undefined' && verse.verse_number === undefined) {
    console.log('Verse data:', verse);
  }

  // Split verse text into words
  useEffect(() => {
    if (verse.text_uthmani) {
      // Split by spaces and filter empty strings
      const verseWords = verse.text_uthmani.split(/\s+/).filter(word => word.trim().length > 0);
      setWords(verseWords);
      
      // Set words in context when this verse is current
      if (isCurrentVerse) {
        setCurrentVerseWords(verseWords);
      }
    }
  }, [verse.text_uthmani, isCurrentVerse, setCurrentVerseWords]);

  useEffect(() => {
    if (isCurrentVerse && verseRef.current) {
      setIsVisible(true);
      verseRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    } else {
      setIsVisible(false);
    }
  }, [isCurrentVerse]);

  return (
    <span
      ref={verseRef}
      className={`inline-block relative transition-all duration-300 ${
        isCurrentVerse
          ? "bg-amber-500/10 rounded-lg px-2 py-1 islamic-glow"
          : ""
      }`}
      id={`verse-${verse.verse_number}`}
    >
      {/* Animated Highlight Effect for Current Verse */}
      {isCurrentVerse && (
        <>
          {/* Main Glow Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-amber-500/15 to-amber-500/10 rounded-lg pointer-events-none verse-highlight-glow"></div>
          
          {/* Moving Shimmer Effect */}
          <div className="absolute inset-0 verse-shimmer rounded-lg pointer-events-none"></div>
        </>
      )}

      {/* Verse Text - Inline */}
      <span
        className={`quranic-text relative z-10 text-right text-4xl leading-relaxed sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl transition-all duration-300 inline ${
          isCurrentVerse 
            ? "text-white" 
            : "text-white"
        }`}
        dir="rtl"
        style={{
          fontFamily: "'Amiri', var(--font-amiri-quran), var(--font-amiri), 'Amiri Quran', 'Traditional Arabic', 'Arabic Typesetting', serif",
          fontWeight: 400,
          fontStyle: 'normal',
          fontSize: 'clamp(1.75rem, 5vw, 4rem)',
        }}
      >
        {isCurrentVerse && words.length > 0 ? (
          <>
            {words.map((word, index) => {
              const isCurrentWord = currentWordIndex === index && isCurrentVerse;
              return (
                <span
                  key={index}
                  className={`inline transition-all duration-300 ${
                    isCurrentWord 
                      ? "word-highlight-gold" 
                      : ""
                  }`}
                  style={{
                    marginLeft: '0.15em',
                    marginRight: '0.15em',
                  }}
                >
                  {word}
                </span>
              );
            })}
          </>
        ) : (
          verse.text_uthmani
        )}
      </span>
      
      {/* Verse separator with number inside */}
      <span 
        className={`inline-block mx-3 relative transition-all duration-300 ${
          isCurrentVerse 
            ? "text-amber-400/60" 
            : "text-amber-500/30"
        }`}
        style={{
          fontFamily: 'var(--font-amiri-quran), var(--font-amiri), serif',
          fontSize: 'clamp(1.5rem, 4vw, 3rem)',
        }}
      >
        <span className="relative inline-block" style={{ fontSize: 'inherit' }}>
          <span 
            className="absolute inset-0 flex items-center justify-center"
            style={{
              fontSize: '0.4em',
              lineHeight: '1',
            }}
          >
            <span 
              className={`font-bold transition-all duration-300 ${
                isCurrentVerse 
                  ? "text-amber-200 verse-number-pulse" 
                  : "text-amber-300/80"
              }`}
              style={{
                WebkitTextFillColor: isCurrentVerse ? '#fef3c7' : '#fcd34d',
                color: isCurrentVerse ? '#fef3c7' : '#fcd34d',
                fontSize: '1em',
                fontWeight: 'bold',
              }}
            >
              {toArabicNumerals(verse.verse_number ?? verse.id ?? 0)}
            </span>
          </span>
          <span style={{ fontSize: 'inherit' }}>۝</span>
        </span>
      </span>
    </span>
  );
}

