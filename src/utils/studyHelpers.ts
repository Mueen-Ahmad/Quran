import type { RevelationPeriod, SurahEntry } from '../types/surah';

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export function toBanglaDigits(input: number | string): string {
  const str = String(input);
  return str.replace(/[0-9]/g, (d) => BANGLA_DIGITS[Number(d)] ?? d);
}

export function toEnglishDigits(input: string): string {
  return input.replace(/[০-৯]/g, (ch) => {
    const idx = BANGLA_DIGITS.indexOf(ch as (typeof BANGLA_DIGITS)[number]);
    return idx >= 0 ? String(idx) : ch;
  });
}

export function normalizeSearchText(text: string): string {
  return toEnglishDigits(text).trim().toLowerCase();
}

export interface SurahFilterOptions {
  query: string;
  periodFilter: 'all' | RevelationPeriod;
  onlyStudied?: boolean;
  studiedNumbers?: number[];
}

export function filterSurahs(
  surahs: readonly SurahEntry[],
  options: SurahFilterOptions
): SurahEntry[] {
  const normalizedQuery = normalizeSearchText(options.query);
  const studiedSet = new Set(options.studiedNumbers ?? []);

  return surahs.filter((surah) => {
    if (options.periodFilter !== 'all' && surah.period !== options.periodFilter) {
      return false;
    }

    if (options.onlyStudied && !studiedSet.has(surah.number)) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      String(surah.number),
      surah.banglaNumber,
      surah.nameBangla,
      surah.shortName,
      surah.nameArabic,
      surah.period,
      surah.centralTheme ?? '',
      ...surah.majorThemes,
    ]
      .join(' ')
      .toLowerCase();

    return (
      haystack.includes(normalizedQuery) ||
      toEnglishDigits(haystack).includes(normalizedQuery)
    );
  });
}

export interface StudyProgressSummary {
  completedCount: number;
  totalCount: number;
  percentage: number;
  completedBangla: string;
  totalBangla: string;
  percentageBangla: string;
  makkiCompleted: number;
  makkiTotal: number;
  madaniCompleted: number;
  madaniTotal: number;
}

export function calculateStudyProgress(
  surahs: readonly SurahEntry[],
  studiedNumbers: readonly number[]
): StudyProgressSummary {
  const validIds = new Set(surahs.map((s) => s.number));
  const completedSet = new Set(studiedNumbers.filter((n) => validIds.has(n)));

  const totalCount = surahs.length;
  const completedCount = completedSet.size;
  const percentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  let makkiTotal = 0;
  let makkiCompleted = 0;
  let madaniTotal = 0;
  let madaniCompleted = 0;

  for (const s of surahs) {
    const done = completedSet.has(s.number);
    if (s.period === 'মাক্কি') {
      makkiTotal += 1;
      if (done) makkiCompleted += 1;
    } else {
      madaniTotal += 1;
      if (done) madaniCompleted += 1;
    }
  }

  return {
    completedCount,
    totalCount,
    percentage,
    completedBangla: toBanglaDigits(completedCount),
    totalBangla: toBanglaDigits(totalCount),
    percentageBangla: toBanglaDigits(percentage),
    makkiCompleted,
    makkiTotal,
    madaniCompleted,
    madaniTotal,
  };
}

export function getAdjacentSurahs(
  surahs: readonly SurahEntry[],
  currentNumber: number
): { prev: SurahEntry | null; next: SurahEntry | null } {
  const idx = surahs.findIndex((s) => s.number === currentNumber);
  if (idx === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: idx > 0 ? surahs[idx - 1] : null,
    next: idx < surahs.length - 1 ? surahs[idx + 1] : null,
  };
}

export function buildStudyNotesMarkdown(
  surahs: readonly SurahEntry[],
  notesBySurah: Record<number, string>,
  studiedNumbers: readonly number[]
): string {
  const studiedSet = new Set(studiedNumbers);
  const lines: string[] = [
    '# এক নজরে কুরআন — আমার অধ্যয়ন ও ভাবনা',
    '',
  ];

  let hasAny = false;
  for (const surah of surahs) {
    const note = (notesBySurah[surah.number] ?? '').trim();
    const isStudied = studiedSet.has(surah.number);
    if (!note && !isStudied) continue;
    hasAny = true;
    lines.push(
      `## ${surah.banglaNumber}. ${surah.nameBangla} (${surah.nameArabic})`
    );
    lines.push(
      `- অবস্থান: ${isStudied ? 'অধ্যয়ন সম্পন্ন' : 'চলমান'} · ধরন: ${surah.period} · আয়াত: ${surah.ayahCountBangla}`
    );
    if (note) {
      lines.push('');
      lines.push(note);
    }
    lines.push('');
  }

  if (!hasAny) {
    lines.push('এখনো কোনো সূরা সম্পন্ন করা হয়নি বা ব্যক্তিগত ভাবনা সংরক্ষণ করা হয়নি।');
  }

  return lines.join('\n');
}
