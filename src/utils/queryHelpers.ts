import type {
  QueryPreset,
  QuerySortBy,
  QueryTopicId,
  RevelationPeriod,
  SurahEntry,
} from '../types/surah';
import { normalizeSearchText, toBanglaDigits, toEnglishDigits } from './studyHelpers';

export interface QueryTopicDefinition {
  id: QueryTopicId;
  label: string;
  preset: Exclude<QueryPreset, 'allTopics' | 'singleTopic'>;
}

export const QUERY_TOPIC_DEFINITIONS: readonly QueryTopicDefinition[] = [
  { id: 'mushafPosition', label: 'মুসহাফ অবস্থান', preset: 'overview' },
  { id: 'revelationOrder', label: 'ক্রম (নাযিল ক্রম)', preset: 'overview' },
  { id: 'period', label: 'শ্রেণিবিভাগ', preset: 'overview' },
  { id: 'ayahCount', label: 'আয়াত সংখ্যা', preset: 'overview' },
  { id: 'revelationStage', label: 'অবতীর্ণের প্রেক্ষাপট', preset: 'overview' },
  { id: 'revelationOrderText', label: 'তারতীব বিন-নুযুল', preset: 'overview' },
  { id: 'mushafOrderText', label: 'তারতীব ফিল-মুসহাফ', preset: 'overview' },
  { id: 'nameOrigin', label: 'নামের রহস্য', preset: 'themesAndLinks' },
  { id: 'majorThemes', label: 'মেজর থিম', preset: 'overview' },
  { id: 'centralTheme', label: 'সেন্ট্রাল থিম', preset: 'themesAndLinks' },
  { id: 'startEndConnection', label: 'শুরু-শেষ সম্পর্ক', preset: 'themesAndLinks' },
  {
    id: 'otherSurahConnection',
    label: 'অন্য সূরার সঙ্গে সম্পর্ক',
    preset: 'themesAndLinks',
  },
  { id: 'shaneNuzul', label: 'শানে নুযুল', preset: 'contextAndVirtues' },
  { id: 'segments', label: 'সেগমেন্ট বিভাজন', preset: 'contextAndVirtues' },
  { id: 'fazilat', label: 'ফজিলত', preset: 'contextAndVirtues' },
  {
    id: 'causeAndEffect',
    label: 'কজ অ্যান্ড ইফেক্ট (কার্যকারণ)',
    preset: 'contextAndVirtues',
  },
  { id: 'gotipoth', label: 'সূরার গতিপথ', preset: 'flowAndReflections' },
  { id: 'overviewRows', label: 'আয়াতভিত্তিক ওভারভিউ', preset: 'flowAndReflections' },
  { id: 'caseStudy', label: 'কেইস-স্টাডি', preset: 'flowAndReflections' },
  {
    id: 'reflections',
    label: 'রিফ্লেকশনস / তাদাব্বুর',
    preset: 'flowAndReflections',
  },
] as const;

export function getSurahTopicLines(
  surah: SurahEntry,
  topicId: QueryTopicId
): string[] | null {
  switch (topicId) {
    case 'mushafPosition':
      return [`সূরা নং: ${surah.banglaNumber} (পৃষ্ঠা ${toBanglaDigits(surah.bookPageStart)})`];
    case 'revelationOrder':
      return [`ক্রম ${toBanglaDigits(surah.revelationOrder)}`];
    case 'period':
      return [surah.period];
    case 'ayahCount':
      return [`${surah.ayahCountBangla}টি আয়াত`];
    case 'revelationStage':
      return [surah.revelationStage];
    case 'revelationOrderText':
      return [surah.revelationOrderText];
    case 'mushafOrderText':
      return [surah.mushafOrderText];
    case 'nameOrigin':
      return [surah.nameOrigin];
    case 'majorThemes':
      return surah.majorThemes.map(
        (theme, idx) => `০${toBanglaDigits(idx + 1)}. ${theme}`
      );
    case 'centralTheme':
      return surah.centralTheme ? [surah.centralTheme] : null;
    case 'startEndConnection':
      return [surah.startEndConnection];
    case 'otherSurahConnection':
      return [
        `${surah.otherSurahConnection.connectedSurahName}: ${surah.otherSurahConnection.text}`,
      ];
    case 'shaneNuzul': {
      const lines = [surah.shaneNuzul.text];
      if (surah.shaneNuzul.source) {
        lines.push(`তথ্যসূত্র: ${surah.shaneNuzul.source}`);
      }
      return lines;
    }
    case 'segments':
      return surah.segments && surah.segments.length > 0
        ? surah.segments.map(
            (seg, idx) =>
              `অংশ ০${toBanglaDigits(idx + 1)} (${seg.title}): ${seg.description}`
          )
        : null;
    case 'fazilat':
      return surah.fazilat && surah.fazilat.length > 0
        ? surah.fazilat.map((item) =>
            item.source ? `${item.text} (সূত্র: ${item.source})` : item.text
          )
        : null;
    case 'causeAndEffect':
      return surah.causeAndEffect
        ? [
            `কারণ/করণীয়: ${surah.causeAndEffect.cause}`,
            `ফলাফল/প্রভাব: ${surah.causeAndEffect.effect}`,
          ]
        : null;
    case 'gotipoth':
      return surah.gotipoth && surah.gotipoth.length > 0
        ? surah.gotipoth.map(
            (step) =>
              `${toBanglaDigits(step.step)}. ${step.title}: ${step.description}`
          )
        : null;
    case 'overviewRows':
      return surah.overviewRows && surah.overviewRows.length > 0
        ? surah.overviewRows.map(
            (row) => `আয়াত ${row.ayahRange}: ${row.summary}`
          )
        : null;
    case 'caseStudy': {
      const lines = [surah.caseStudy.text];
      if (surah.caseStudy.source) {
        lines.push(`তথ্যসূত্র: ${surah.caseStudy.source}`);
      }
      return lines;
    }
    case 'reflections':
      return surah.reflections.map(
        (ref, idx) =>
          `${toBanglaDigits(idx + 1)}. ${ref.text} (সূত্র: ${ref.source})`
      );
  }
}

export interface QuerySurahsOptions {
  query: string;
  periodFilter: 'all' | RevelationPeriod;
  sortBy: QuerySortBy;
  searchInTopic?: QueryTopicId | 'all';
}

export function buildSurahSearchCorpus(
  surah: SurahEntry,
  scope: QueryTopicId | 'all' = 'all'
): string {
  const baseHeader = [
    String(surah.number),
    surah.banglaNumber,
    surah.nameBangla,
    surah.shortName,
    surah.nameArabic,
  ];

  if (scope !== 'all') {
    const topicLines = getSurahTopicLines(surah, scope) ?? [];
    return [...baseHeader, ...topicLines].join(' ').toLowerCase();
  }

  const allTopicLines = QUERY_TOPIC_DEFINITIONS.flatMap(
    (def) => getSurahTopicLines(surah, def.id) ?? []
  );

  return [...baseHeader, ...allTopicLines].join(' ').toLowerCase();
}

export function querySurahs(
  surahs: readonly SurahEntry[],
  options: QuerySurahsOptions
): SurahEntry[] {
  const normalizedQuery = normalizeSearchText(options.query);
  const scope = options.searchInTopic ?? 'all';

  const filtered = surahs.filter((surah) => {
    if (options.periodFilter !== 'all' && surah.period !== options.periodFilter) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const corpus = buildSurahSearchCorpus(surah, scope);
    return (
      corpus.includes(normalizedQuery) ||
      toEnglishDigits(corpus).includes(normalizedQuery)
    );
  });

  const sorted = [...filtered];
  if (options.sortBy === 'revelation') {
    sorted.sort((a, b) => a.revelationOrder - b.revelationOrder);
  } else if (options.sortBy === 'ayahCount') {
    sorted.sort((a, b) => b.ayahCount - a.ayahCount || a.number - b.number);
  } else {
    sorted.sort((a, b) => a.number - b.number);
  }

  return sorted;
}
