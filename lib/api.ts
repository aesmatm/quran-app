// API Base URLs
const QURAN_API_BASE = 'https://api.quran.com/api/v4';
const MP3QURAN_API_BASE = 'https://mp3quran.net/api/v3';

// Types
export interface Surah {
  id: number;
  revelation_place: string;
  revelation_order: number;
  bismillah_pre: boolean;
  name_simple: string;
  name_complex: string;
  name_arabic: string;
  verses_count: number;
  pages: number[];
  translated_name: {
    name: string;
    language_name: string;
  };
}

export interface SurahResponse {
  chapters: Surah[];
}

export interface Verse {
  id: number;
  verse_number: number;
  verse_key: string;
  juz_number: number;
  hizb_number: number;
  rub_el_hizb_number: number;
  ruku_number: number;
  manzil_number: number;
  sajdah_type: string | null;
  sajdah_number: number | null;
  text_uthmani: string;
  text_uthmani_simple: string;
  text_uthmani_tajweed: string | null;
  text_indopak: string;
  text_uthmani_indopak: string;
  verse_index: number;
  page_number: number;
  image_url: string;
  image_width: number;
  image_directory: string;
}

export interface VersesResponse {
  verses: Verse[];
}

export interface Reciter {
  id: number;
  name: string;
  recitation_style: string;
  bio: string;
  moshaf: {
    id: number;
    name: string;
    server: string;
    surah_total: number;
    moshaf_type: number;
  }[];
}

export interface RecitersResponse {
  reciters: Reciter[];
}

/**
 * Fetches all surahs (chapters) from Quran.com API
 * @returns Promise<Surah[]> Array of surah objects
 */
export async function fetchSurahs(): Promise<Surah[]> {
  try {
    const response = await fetch(`${QURAN_API_BASE}/chapters?language=ar`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch surahs: ${response.statusText}`);
    }
    
    const data: SurahResponse = await response.json();
    return data.chapters;
  } catch (error) {
    console.error('Error fetching surahs:', error);
    throw error;
  }
}

/**
 * Fetches all reciters from MP3Quran API
 * @returns Promise<Reciter[]> Array of reciter objects
 */
export async function fetchReciters(): Promise<Reciter[]> {
  try {
    const response = await fetch(`${MP3QURAN_API_BASE}/reciters?language=ar`, {
      next: { revalidate: 7200 }, // Cache for 2 hours
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch reciters: ${response.statusText}`);
    }
    
    const data: RecitersResponse = await response.json();
    return data.reciters;
  } catch (error) {
    console.error('Error fetching reciters:', error);
    throw error;
  }
}

/**
 * Fetches verses (text) for a specific surah from Quran.com API
 * @param chapterNumber - The chapter/surah number (1-114)
 * @returns Promise<Verse[]> Array of verse objects
 */
export async function getSurahText(chapterNumber: number): Promise<Verse[]> {
  if (chapterNumber < 1 || chapterNumber > 114) {
    throw new Error('Chapter number must be between 1 and 114');
  }

  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(
        `${QURAN_API_BASE}/quran/verses/uthmani?chapter_number=${chapterNumber}`,
        {
          next: { revalidate: 3600 }, // Cache for 1 hour
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      
      if (!response.ok) {
        throw new Error(`Failed to fetch surah text: ${response.statusText}`);
      }
      
      const data: VersesResponse = await response.json();
      return data.verses;
    } catch (error) {
      lastError = error as Error;
      console.error(
        `Error fetching surah text for chapter ${chapterNumber} (attempt ${attempt}/${maxRetries}):`,
        error
      );
      
      // Wait before retrying (exponential backoff)
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      }
    }
  }

  throw lastError || new Error('Failed to fetch surah text after retries');
}

/**
 * Constructs the full MP3 audio URL for a specific reciter and surah
 * @param reciterServerUrl - The server URL from the reciter's moshaf object
 * @param surahId - The surah/chapter ID (1-114)
 * @returns string The full MP3 URL
 */
export function getReciterAudioUrl(reciterServerUrl: string, surahId: number): string {
  if (surahId < 1 || surahId > 114) {
    throw new Error('Surah ID must be between 1 and 114');
  }
  
  // Pad surahId to 3 digits (e.g., 1 -> "001", 10 -> "010", 100 -> "100")
  const paddedSurahId = surahId.toString().padStart(3, '0');
  
  // Ensure the server URL doesn't have a trailing slash
  const cleanServerUrl = reciterServerUrl.replace(/\/$/, '');
  
  // Construct the full MP3 URL
  return `${cleanServerUrl}/${paddedSurahId}.mp3`;
}

