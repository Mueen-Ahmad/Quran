import type { FlowPathOrder, RevelationPeriod, SurahEntry } from '../types/surah';

export interface FlowPathModeInfo {
  order: FlowPathOrder;
  title: string;
  shortLabel: string;
  subtitle: string;
  badgePrefix: string;
}

const MODE_INFO: Record<FlowPathOrder, FlowPathModeInfo> = {
  nuzul: {
    order: 'nuzul',
    title: 'তারতীব বিন-নুযুল অনুযায়ী গতিপথ',
    shortLabel: 'তারতীব বিন-নুযুল (নাযিল ক্রম)',
    subtitle:
      'নাযিলের ঐতিহাসিক ধারাবাহিকতা অনুসারে প্রথম ওহী সূরা আলাক (ক্রম ১) থেকে শেষ নাযিলকৃত সূরা নাসর (ক্রম ১১৪) পর্যন্ত প্রতিটি সূরার গতিপথ ও আয়াত ওভারভিউ।',
    badgePrefix: 'নাযিল ক্রম',
  },
  mushaf: {
    order: 'mushaf',
    title: 'তারতীব ফিল-মুসহাফ অনুযায়ী গতিপথ',
    shortLabel: 'তারতীব ফিল-মুসহাফ (মুসহাফ বিন্যাস)',
    subtitle:
      'বর্তমান কুরআন মাজীদের সূরা বিন্যাস অনুসারে সূরা মাআরিজ (৭০) থেকে সূরা নাস (১১৪) পর্যন্ত প্রতিটি সূরার বিষয়ভিত্তিক গতিপথ ও আয়াত ওভারভিউ।',
    badgePrefix: 'সূরা নং',
  },
};

export function getFlowPathModeInfo(order: FlowPathOrder): FlowPathModeInfo {
  return MODE_INFO[order];
}

export function buildFlowPathSurahs(
  surahs: readonly SurahEntry[],
  order: FlowPathOrder,
  periodFilter: 'all' | RevelationPeriod = 'all'
): SurahEntry[] {
  const filtered =
    periodFilter === 'all'
      ? [...surahs]
      : surahs.filter((s) => s.period === periodFilter);

  filtered.sort((a, b) => {
    if (order === 'nuzul') {
      return a.revelationOrder - b.revelationOrder || a.number - b.number;
    }
    return a.number - b.number;
  });

  return filtered;
}
