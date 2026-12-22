import type { SurahEntry } from '../types/surah';
import { surahs1to5 } from './surahs1to5';
import { surahs6to10 } from './surahs6to10';
import { surahs11to15 } from './surahs11to15';
import { surahs16to20 } from './surahs16to20';
import { surahs21to25 } from './surahs21to25';
import { surahs26to30 } from './surahs26to30';
import { surahs31to35 } from './surahs31to35';
import { surahs36to39 } from './surahs36to39';
import { surahs40to44 } from './surahs40to44';
import { surahs45to49 } from './surahs45to49';
import { surahs50to54 } from './surahs50to54';
import { surahs55to59 } from './surahs55to59';
import { surahs60to64 } from './surahs60to64';
import { surahs65to69 } from './surahs65to69';
import { surahs70to75 } from './surahs70to75';
import { surahs76to80 } from './surahs76to80';
import { surahs81to85 } from './surahs81to85';
import { surahs86to91 } from './surahs86to91';
import { surahsPart1 } from './surahsPart1';
import { surahsPart2 } from './surahsPart2';
import { surahsPart3 } from './surahsPart3';

export const SURAHS: SurahEntry[] = [
  ...surahs1to5,
  ...surahs6to10,
  ...surahs11to15,
  ...surahs16to20,
  ...surahs21to25,
  ...surahs26to30,
  ...surahs31to35,
  ...surahs36to39,
  ...surahs40to44,
  ...surahs45to49,
  ...surahs50to54,
  ...surahs55to59,
  ...surahs60to64,
  ...surahs65to69,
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
  coveredRange: 'সূরা ১ (ফাতিহা) – সূরা ১১৪ (নাস)',
  pageRange: 'পৃষ্ঠা ২৫–৬০৭',
  totalSurahs: SURAHS.length,
} as const;
