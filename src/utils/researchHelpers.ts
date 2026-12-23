import type { SurahEntry } from '../types/surah';
import { toBanglaDigits } from './studyHelpers';

export interface ThemeClusterDefinition {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  accent: 'emerald' | 'amber' | 'sky';
  keywords: string[];
}

export interface ThemeClusterMatch {
  cluster: ThemeClusterDefinition;
  surahs: SurahEntry[];
  makkiCount: number;
  madaniCount: number;
  internalLinks: Array<{ from: number; to: number }>;
}

export interface SurahComparisonSummary {
  left: SurahEntry;
  right: SurahEntry;
  samePeriod: boolean;
  ayahDelta: number;
  ayahDeltaBangla: string;
  revelationGap: number;
  revelationGapBangla: string;
  mushafGap: number;
  mushafGapBangla: string;
  directlyConnected: boolean;
  sharedClusterIds: string[];
  sharedClusterTitles: string[];
}

export interface ConnectionChain {
  id: string;
  surahNumbers: number[];
  surahs: SurahEntry[];
}

export const THEME_CLUSTER_DEFINITIONS: readonly ThemeClusterDefinition[] = [
  {
    id: 'tawhid',
    title: 'তাওহীদ ও শিরকের খণ্ডন',
    shortTitle: 'তাওহীদ',
    description: 'একত্ববাদ, আল্লাহর গুণাবলি, সৃষ্টিজগতের নিদর্শন ও শিরকের অসারতা।',
    accent: 'emerald',
    keywords: ['তাওহীদ', 'শিরক', 'একত্ববাদ', 'এক আল্লাহ', 'ইলাহ', 'রব'],
  },
  {
    id: 'akhirat',
    title: 'আখিরাত ও বিচার দিবস',
    shortTitle: 'আখিরাত',
    description: 'পুনরুত্থান, হাশর, জান্নাত, জাহান্নাম ও চূড়ান্ত জবাবদিহিতা।',
    accent: 'amber',
    keywords: ['আখিরাত', 'কিয়ামাত', 'জান্নাত', 'জাহান্নাম', 'পুনরুত্থান', 'বিচার'],
  },
  {
    id: 'prophets',
    title: 'নবি-রাসূল ও ইতিহাস',
    shortTitle: 'নবিদের ইতিহাস',
    description: 'পূর্ববর্তী নবিদের দাওয়াত, পরীক্ষা ও অবাধ্য জাতিসমূহের পরিণতি।',
    accent: 'sky',
    keywords: ['ইবরাহীম', 'মুসা', 'নূহ', 'দাউদ', 'সুলাইমান', 'ইউসুফ', 'নবিদের'],
  },
  {
    id: 'quran',
    title: 'কুরআনের মর্যাদা ও ওহি',
    shortTitle: 'কুরআন ও ওহি',
    description: 'কুরআনের সত্যতা, বিচক্ষণতা, হিদায়াত ও রাসূল ﷺ-এর নুবুওয়াত।',
    accent: 'emerald',
    keywords: ['ওহি', 'কিতাব', 'হিদায়াত', 'নুবুওয়াত', 'রিসালাত', 'কুরআনের'],
  },
  {
    id: 'society',
    title: 'সমাজ, পরিবার ও ন্যায়বিচার',
    shortTitle: 'সমাজ ও আইন',
    description: 'পারিবারিক বিধান, পর্দা, উত্তরাধিকার, এতিম ও ন্যায়পরায়ণতা।',
    accent: 'sky',
    keywords: ['পরিবার', 'বিয়ে', 'তালাক', 'পর্দা', 'এতিম', 'ন্যায়', 'আইন'],
  },
  {
    id: 'charity',
    title: 'সম্পদ, দান ও পরীক্ষা',
    shortTitle: 'দান ও সম্পদ',
    description: 'দান-সাদাকা, যাকাত, কৃপণতা বর্জন ও দুনিয়ার ভোগ-বিলাস।',
    accent: 'amber',
    keywords: ['দান', 'সাদাকা', 'যাকাত', 'সম্পদ', 'কৃপণ', 'প্রাচুর্য', 'দুনিয়া'],
  },
  {
    id: 'hypocrites',
    title: 'মুনাফিক ও অবাধ্যতার পরিণতি',
    shortTitle: 'মুনাফিক ও সতর্কতা',
    description: 'কপটতা, অহংকার, সত্য প্রত্যাখ্যান ও কাফিরদের বিরোধিতা।',
    accent: 'amber',
    keywords: ['মুনাফিক', 'অহংকার', 'অবাধ্য', 'কাফির', 'ষড়যন্ত্র', 'কুফর'],
  },
  {
    id: 'gratitude',
    title: 'নিয়ামাত, কৃতজ্ঞতা ও ইবাদাত',
    shortTitle: 'কৃতজ্ঞতা ও ইবাদাত',
    description: 'আল্লাহর অনুগ্রহ স্মরণ, শুকরিয়া, নামাজ, দুআ ও সাওম।',
    accent: 'emerald',
    keywords: ['নিয়ামাত', 'কৃতজ্ঞতা', 'শুকরিয়া', 'ইবাদাত', 'নামাজ', 'দুআ', 'তাওয়াক্কুল'],
  },
  {
    id: 'patience',
    title: 'ধৈর্য, দাওয়াত ও নেতৃত্ব',
    shortTitle: 'ধৈর্য ও নেতৃত্ব',
    description: 'সংকটে অবিচল থাকা, সৎকাজের আদেশ, জিহাদ ও আদর্শ নেতৃত্ব।',
    accent: 'sky',
    keywords: ['ধৈর্য', 'সবর', 'নেতৃত্ব', 'হিজরত', 'যুদ্ধ', 'দাওয়াত', 'বিজয়'],
  },
  {
    id: 'creation',
    title: 'সৃষ্টিজগৎ ও প্রজ্ঞা',
    shortTitle: 'সৃষ্টি ও প্রজ্ঞা',
    description: 'আসমান-জমিন, মানব সৃষ্টি, বৈচিত্র্য ও চিন্তাশীলতার আহ্বান।',
    accent: 'emerald',
    keywords: ['মহাকাশ', 'মহাবিশ্ব', 'নিদর্শন', 'মানুষ সৃষ্টি', 'প্রজ্ঞা', 'চিন্তা'],
  },
];

function getSurahSearchBlob(surah: SurahEntry): string {
  const parts: string[] = [
    surah.nameBangla,
    surah.nameOrigin,
    surah.centralTheme ?? '',
    surah.startEndConnection,
    surah.shaneNuzul.text,
    ...surah.majorThemes,
  ];
  if (surah.segments) {
    for (const seg of surah.segments) {
      parts.push(seg.title, seg.description);
    }
  }
  if (surah.gotipoth) {
    for (const step of surah.gotipoth) {
      parts.push(step.title, step.description);
    }
  }
  return parts.join(' ');
}

export function buildThemeClusters(
  surahs: readonly SurahEntry[]
): ThemeClusterMatch[] {
  const blobs = new Map<number, string>();
  for (const s of surahs) {
    blobs.set(s.number, getSurahSearchBlob(s));
  }

  return THEME_CLUSTER_DEFINITIONS.map((cluster) => {
    const scored = surahs
      .map((surah) => {
        const blob = blobs.get(surah.number) ?? '';
        let score = 0;
        for (const kw of cluster.keywords) {
          if (blob.includes(kw)) {
            score += 1;
          }
        }
        return { surah, score };
      })
      .filter((item) => item.score >= 2 || (item.score >= 1 && cluster.id === 'charity'))
      .sort((a, b) => b.score - a.score || a.surah.number - b.surah.number);

    const matchedSurahs = scored.map((item) => item.surah);
    const numSet = new Set(matchedSurahs.map((s) => s.number));
    const internalLinks: Array<{ from: number; to: number }> = [];

    for (const s of matchedSurahs) {
      const target = s.otherSurahConnection.connectedSurahNumber;
      if (typeof target === 'number' && numSet.has(target)) {
        internalLinks.push({ from: s.number, to: target });
      }
    }

    return {
      cluster,
      surahs: matchedSurahs,
      makkiCount: matchedSurahs.filter((s) => s.period === 'মাক্কি').length,
      madaniCount: matchedSurahs.filter((s) => s.period === 'মাদানি').length,
      internalLinks,
    };
  });
}

export function compareSurahs(
  left: SurahEntry,
  right: SurahEntry,
  allSurahs: readonly SurahEntry[]
): SurahComparisonSummary {
  const ayahDelta = Math.abs(left.ayahCount - right.ayahCount);
  const revelationGap = Math.abs(left.revelationOrder - right.revelationOrder);
  const mushafGap = Math.abs(left.number - right.number);

  const directlyConnected =
    left.otherSurahConnection.connectedSurahNumber === right.number ||
    right.otherSurahConnection.connectedSurahNumber === left.number;

  const clusters = buildThemeClusters(allSurahs);
  const shared = clusters.filter(
    (c) =>
      c.surahs.some((s) => s.number === left.number) &&
      c.surahs.some((s) => s.number === right.number)
  );

  return {
    left,
    right,
    samePeriod: left.period === right.period,
    ayahDelta,
    ayahDeltaBangla: toBanglaDigits(ayahDelta),
    revelationGap,
    revelationGapBangla: toBanglaDigits(revelationGap),
    mushafGap,
    mushafGapBangla: toBanglaDigits(mushafGap),
    directlyConnected,
    sharedClusterIds: shared.map((c) => c.cluster.id),
    sharedClusterTitles: shared.map((c) => c.cluster.shortTitle),
  };
}

export function buildConnectionChains(
  surahs: readonly SurahEntry[],
  minChainLength = 3
): ConnectionChain[] {
  const byNumber = new Map<number, SurahEntry>();
  for (const s of surahs) {
    byNumber.set(s.number, s);
  }

  // Directed graph: ascending reading-order links (prev -> s.number) to avoid 1 <-> 2 cycle
  const adjacency = new Map<number, number[]>();
  for (const s of surahs) {
    const prev = s.otherSurahConnection.connectedSurahNumber;
    if (typeof prev === 'number' && byNumber.has(prev) && prev < s.number) {
      const list = adjacency.get(prev) ?? [];
      list.push(s.number);
      adjacency.set(prev, list);
    }
  }

  const hasIncoming = new Set<number>();
  for (const targets of adjacency.values()) {
    for (const t of targets) {
      hasIncoming.add(t);
    }
  }

  const chains: ConnectionChain[] = [];
  const visited = new Set<number>();

  const starts = surahs
    .map((s) => s.number)
    .filter((n) => adjacency.has(n) && !hasIncoming.has(n));

  for (const start of starts) {
    const seq: number[] = [];
    let current: number | undefined = start;
    while (current !== undefined && !visited.has(current)) {
      visited.add(current);
      seq.push(current);
      const nextList = adjacency.get(current);
      current = nextList && nextList.length > 0 ? nextList[0] : undefined;
    }
    if (seq.length >= minChainLength) {
      chains.push({
        id: `chain-${seq[0]}-${seq[seq.length - 1]}`,
        surahNumbers: seq,
        surahs: seq
          .map((n) => byNumber.get(n))
          .filter((s): s is SurahEntry => Boolean(s)),
      });
    }
  }

  return chains.sort((a, b) => b.surahNumbers.length - a.surahNumbers.length);
}
