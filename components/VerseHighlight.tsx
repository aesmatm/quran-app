"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface VerseHighlightContextType {
  currentVerse: number | null;
  setCurrentVerse: (verse: number | null) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  currentWordIndex: number | null;
  setCurrentWordIndex: (index: number | null) => void;
  currentVerseWords: string[];
  setCurrentVerseWords: (words: string[]) => void;
}

const VerseHighlightContext = createContext<VerseHighlightContextType | undefined>(undefined);

export function VerseHighlightProvider({ children }: { children: ReactNode }) {
  const [currentVerse, setCurrentVerse] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState<number | null>(null);
  const [currentVerseWords, setCurrentVerseWords] = useState<string[]>([]);

  return (
    <VerseHighlightContext.Provider
      value={{ 
        currentVerse, 
        setCurrentVerse, 
        isPlaying, 
        setIsPlaying,
        currentWordIndex,
        setCurrentWordIndex,
        currentVerseWords,
        setCurrentVerseWords
      }}
    >
      {children}
    </VerseHighlightContext.Provider>
  );
}

export function useVerseHighlight() {
  const context = useContext(VerseHighlightContext);
  if (!context) {
    throw new Error("useVerseHighlight must be used within VerseHighlightProvider");
  }
  return context;
}

