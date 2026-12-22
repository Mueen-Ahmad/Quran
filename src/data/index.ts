import type { SurahEntry } from '../types/surah';
import { surahs70to75 } from './surahs70to75';
import { surahs76to80 } from './surahs76to80';
import { surahs81to85 } from './surahs81to85';
import { surahs86to91 } from './surahs86to91';
import { surahsPart1 } from './surahsPart1';
import { surahsPart2 } from './surahsPart2';
import { surahsPart3 } from './surahsPart3';

export const SURAHS: SurahEntry[] = [
  ...surahs70to75,
  ...surahs76to80,
  ...surahs81to85,
  ...surahs86to91,
  ...surahsPart1,
  ...surahsPart2,
  ...surahsPart3,
];

export const BOOK_METADATA = {
  title: 'এক নজরে কুরআন',
  author: 'ড. মিজানুর রহমান আজহারি',
  publisher: 'সত্যায়ন প্রকাশন',
  coveredRange: 'সূরা ৭০ (মাআরিজ) – সূরা ১১৪ (নাস)',
  pageRange: 'পৃষ্ঠা ৩৭৯–৬০৭',
  totalSurahs: SURAHS.length,
} as const;
