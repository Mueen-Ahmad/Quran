import type { SurahEntry } from '../types/surah';
import { surahsPart1 } from './surahsPart1';
import { surahsPart2 } from './surahsPart2';
import { surahsPart3 } from './surahsPart3';

export const SURAHS: SurahEntry[] = [
  ...surahsPart1,
  ...surahsPart2,
  ...surahsPart3,
];

export const BOOK_METADATA = {
  title: 'এক নজরে কুরআন',
  author: 'ড. মিজানুর রহমান আজহারি',
  publisher: 'সত্যায়ন প্রকাশন',
  coveredRange: 'সূরা ৯২ (লাইল) – সূরা ১১৪ (নাস)',
  pageRange: 'পৃষ্ঠা ৪৯০–৬০৭',
  totalSurahs: SURAHS.length,
} as const;
