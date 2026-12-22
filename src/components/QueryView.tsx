import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search, X } from 'lucide-react';
import type {
  QueryPreset,
  QuerySortBy,
  QueryTopicId,
  RevelationPeriod,
  SurahEntry,
} from '../types/surah';
import { toBanglaDigits } from '../utils/studyHelpers';
import {
  QUERY_TOPIC_DEFINITIONS,
  getSurahTopicLines,
  querySurahs,
} from '../utils/queryHelpers';
import { LeafSprig } from './NatureAccents';

interface QueryViewProps {
  surahs: SurahEntry[];
  onOpenSurah: (surahNumber: number) => void;
}

const PRESET_TABS: {
  id: Exclude<QueryPreset, 'singleTopic'>;
  label: string;
}[] = [
  { id: 'overview', label: 'এক নজরে (মূল তালিকা)' },
  { id: 'themesAndLinks', label: 'নাম, থিম ও সম্পর্ক' },
  { id: 'contextAndVirtues', label: 'শানে নুযুল, সেগমেন্ট ও ফজিলত' },
  { id: 'flowAndReflections', label: 'গতিপথ, আয়াত ও তাদাব্বুর' },
  { id: 'allTopics', label: 'সব টপিক (২০টি একসাথে)' },
];

export function QueryView({ surahs, onOpenSurah }: QueryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [periodFilter, setPeriodFilter] = useState<'all' | RevelationPeriod>(
    'all'
  );
  const [sortBy, setSortBy] = useState<QuerySortBy>('mushaf');
  const [activePreset, setActivePreset] =
    useState<Exclude<QueryPreset, 'singleTopic'>>('overview');
  const [selectedTopic, setSelectedTopic] = useState<QueryTopicId | 'preset'>(
    'preset'
  );

  const filteredSurahs = useMemo(
    () =>
      querySurahs(surahs, {
        query: searchQuery,
        periodFilter,
        sortBy,
        searchInTopic: selectedTopic === 'preset' ? 'all' : selectedTopic,
      }),
    [surahs, searchQuery, periodFilter, sortBy, selectedTopic]
  );

  const selectedTopicDef = useMemo(
    () => QUERY_TOPIC_DEFINITIONS.find((d) => d.id === selectedTopic) ?? null,
    [selectedTopic]
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    periodFilter !== 'all' ||
    sortBy !== 'mushaf' ||
    selectedTopic !== 'preset';

  const handleReset = () => {
    setSearchQuery('');
    setPeriodFilter('all');
    setSortBy('mushaf');
    setSelectedTopic('preset');
    setActivePreset('overview');
  };

  const renderLines = (lines: string[] | null) => {
    if (!lines || lines.length === 0) {
      return (
        <span className="text-xs italic text-[#736E64]">
          সংযুক্ত পিডিএফে এই অংশের তথ্য নেই
        </span>
      );
    }
    return (
      <div className="space-y-1.5">
        {lines.map((line, i) => (
          <p key={i} className="text-[13px] leading-[1.65] text-[#292622]">
            {line}
          </p>
        ))}
      </div>
    );
  };

  const renderSurahIdentityCell = (surah: SurahEntry) => (
    <div className="min-w-[170px]">
      <div className="flex items-baseline gap-2">
        <span className="tabular-nums-bn font-serif-bn text-sm font-bold text-[#14533C] modern:text-[#276E32]">
          {surah.banglaNumber}.
        </span>
        <button
          type="button"
          onClick={() => onOpenSurah(surah.number)}
          className="font-serif-bn text-left text-base font-bold text-[#1C1B18] underline-offset-4 transition-colors hover:text-[#14533C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] modern:text-[#3A220F] modern:hover:text-[#276E32]"
        >
          {surah.nameBangla}
        </button>
      </div>
      <div
        className="font-arabic mt-0.5 text-sm text-[#5C5850] modern:text-[#276E32]"
        lang="ar"
      >
        {surah.nameArabic}
      </div>
      <div className="tabular-nums-bn mt-1.5 text-xs text-[#5C5850] modern:text-[#6B4E31]">
        মুসহাফ {surah.banglaNumber} · ক্রম {toBanglaDigits(surah.revelationOrder)} ·{' '}
        {surah.period} · {surah.ayahCountBangla} আয়াত
      </div>
    </div>
  );

  return (
    <main className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div className="border-b border-[#E5E0D5] pb-5 modern:border-b-2 modern:border-[#6D4523]/25">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-bn text-2xl font-bold text-[#14533C] sm:text-3xl modern:text-[#4A2B13]">
                Query — এক নজরে সকল সূরার টপিক তালিকা
              </h1>
              <LeafSprig className="h-8 w-10 shrink-0" />
            </div>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#5C5850] modern:text-[#5C442B]">
              সূরা মাআরিজ (৭০) থেকে সূরা নাস (১১৪) পর্যন্ত ৪৫টি সূরার তারতীব বিন-নুযুল, তারতীব ফিল-মুসহাফ, অবতীর্ণের প্রেক্ষাপট, আয়াত সংখ্যা, ক্রম, শ্রেণিবিভাগ, মুসহাফ অবস্থান, মেজর থিমসহ সকল ২০টি টপিক একসাথে অনুসন্ধান ও তুলনা করুন।
            </p>
          </div>
          <div className="tabular-nums-bn text-sm font-medium text-[#5C5850] modern:text-[#5C442B]">
            মোট প্রদর্শিত:{' '}
            <span className="font-bold text-[#14533C] modern:text-[#276E32]">
              {toBanglaDigits(filteredSurahs.length)}
            </span>{' '}
            / {toBanglaDigits(surahs.length)} সূরা
          </div>
        </div>
      </div>

      {/* Query Toolbar */}
      <section
        aria-label="অনুসন্ধান ও ফিল্টার নিয়ন্ত্রণ"
        className="mt-6 space-y-4 rounded-xl border border-[#E5E0D5] bg-[#FBF9F4] p-4 transition-all duration-200 sm:p-5 modern:rounded-[26px] modern-wood-board"
      >
        <div className="grid gap-3 md:grid-cols-12 md:items-end">
          {/* Search Input */}
          <div className="md:col-span-5">
            <label
              htmlFor="query-search-input"
              className="mb-1.5 block text-xs font-semibold text-[#1C1B18] modern:text-[#4A2B13]"
            >
              বিষয়, শব্দ, সূরার নাম বা নম্বর দিয়ে Query করুন
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#736E64] modern:text-[#6D4523]"
                aria-hidden="true"
              />
              <input
                id="query-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="যেমন: দান, তাকওয়া, কুরাইশ, ফজিলত, ৯৭..."
                className="h-10 w-full rounded-lg border border-[#D9D3C7] bg-white pl-9 pr-8 text-sm text-[#1C1B18] placeholder:text-[#8A8478] focus:border-[#14533C] focus:outline-none focus:ring-2 focus:ring-[#14533C]/15 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#FFFDF8] modern:focus:border-[#276E32] modern:focus:ring-[#276E32]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="অনুসন্ধান শব্দ মুছুন"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#736E64] hover:text-[#1C1B18]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Single Topic Picker */}
          <div className="md:col-span-3">
            <label
              htmlFor="query-topic-select"
              className="mb-1.5 block text-xs font-semibold text-[#1C1B18] modern:text-[#4A2B13]"
            >
              নির্দিষ্ট টপিক অনুযায়ী দেখুন
            </label>
            <select
              id="query-topic-select"
              value={selectedTopic}
              onChange={(e) =>
                setSelectedTopic(e.target.value as QueryTopicId | 'preset')
              }
              className="h-10 w-full rounded-lg border border-[#D9D3C7] bg-white px-3 text-sm text-[#1C1B18] focus:border-[#14533C] focus:outline-none focus:ring-2 focus:ring-[#14533C]/15 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#FFFDF8]"
            >
              <option value="preset">গ্রুপ অনুযায়ী সব কলাম</option>
              {QUERY_TOPIC_DEFINITIONS.map((def) => (
                <option key={def.id} value={def.id}>
                  {def.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Picker */}
          <div className="md:col-span-2">
            <label
              htmlFor="query-sort-select"
              className="mb-1.5 block text-xs font-semibold text-[#1C1B18] modern:text-[#4A2B13]"
            >
              সাজানোর ক্রম
            </label>
            <select
              id="query-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as QuerySortBy)}
              className="h-10 w-full rounded-lg border border-[#D9D3C7] bg-white px-3 text-sm text-[#1C1B18] focus:border-[#14533C] focus:outline-none focus:ring-2 focus:ring-[#14533C]/15 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#FFFDF8]"
            >
              <option value="mushaf">মুসহাফ অবস্থান (৭০–১১৪)</option>
              <option value="revelation">নাযিল ক্রম (তারতীব)</option>
              <option value="ayahCount">আয়াত সংখ্যা (বেশি থেকে কম)</option>
            </select>
          </div>

          {/* Period Filter */}
          <div className="md:col-span-2">
            <span className="mb-1.5 block text-xs font-semibold text-[#1C1B18] modern:text-[#4A2B13]">
              শ্রেণিবিভাগ
            </span>
            <div
              role="group"
              aria-label="শ্রেণিবিভাগ ফিল্টার"
              className="grid h-10 grid-cols-3 gap-1 rounded-lg bg-[#EDE8DD] p-1 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#E7D4AB]"
            >
              {(['all', 'মাক্কি', 'মাদানি'] as const).map((period) => {
                const active = periodFilter === period;
                return (
                  <button
                    key={period}
                    type="button"
                    onClick={() => setPeriodFilter(period)}
                    className={`rounded-md px-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 modern:rounded-lg ${
                      active
                        ? 'bg-white text-[#14533C] font-semibold shadow-xs modern-push-green modern:font-bold'
                        : 'text-[#5C5850] hover:text-[#1C1B18] modern:text-[#4B311A]'
                    }`}
                  >
                    {period === 'all' ? 'সব' : period}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Preset View Tabs + Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D5] pt-3.5 modern:border-t-2 modern:border-[#6D4523]/20">
          <div
            role="tablist"
            aria-label="টপিক গ্রুপ নির্বাচন"
            className="flex flex-wrap items-center gap-1.5 modern:gap-2.5"
          >
            {PRESET_TABS.map((tab) => {
              const isActive =
                selectedTopic === 'preset' && activePreset === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedTopic('preset');
                    setActivePreset(tab.id);
                  }}
                  className={`h-9 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14533C] sm:text-sm modern:rounded-xl ${
                    isActive
                      ? 'bg-[#14533C] text-white font-semibold modern-push-green modern:font-bold'
                      : 'border border-[#E5E0D5] bg-white text-[#5C5850] hover:border-[#14533C]/40 hover:text-[#1C1B18] modern-push-cream'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D9D3C7] bg-white px-3 text-xs font-medium text-[#1C1B18] whitespace-nowrap transition-colors hover:border-[#14533C] hover:text-[#14533C] modern-push-amber modern:rounded-xl modern:font-bold"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>রিসেট করুন</span>
            </button>
          )}
        </div>
      </section>

      {/* Empty State */}
      {filteredSurahs.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#E5E0D5] bg-white p-10 text-center modern:rounded-[26px] modern-parchment-scroll">
          <p className="font-serif-bn text-lg font-bold text-[#1C1B18] modern:text-[#4A2B13]">
            আপনার Query অনুযায়ী কোনো সূরা পাওয়া যায়নি
          </p>
          <p className="mt-1.5 text-sm text-[#5C5850]">
            অনুসন্ধানের শব্দ বা ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-[#14533C] px-4 text-sm font-medium text-white hover:bg-[#0F402E] modern-push-green modern:rounded-xl"
          >
            সব ফিল্টার রিসেট করুন
          </button>
        </div>
      ) : selectedTopicDef ? (
        /* Single Selected Topic Focused Table */
        <div className="mt-6 overflow-x-auto rounded-xl border border-[#E5E0D5] bg-white modern:rounded-[26px] modern-parchment-scroll">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5E0D5] bg-[#F1EDE4] text-xs font-bold text-[#1C1B18] modern:border-b-2 modern:border-[#281407] modern:bg-gradient-to-r modern:from-[#5D371B] modern:to-[#452710] modern:text-[#FFF8E7]">
                <th scope="col" className="w-64 px-4 py-3.5">
                  সূরা ও মূল পরিচিতি
                </th>
                <th scope="col" className="px-4 py-3.5">
                  {selectedTopicDef.label}
                </th>
                <th scope="col" className="w-28 px-4 py-3.5 text-right">
                  বিস্তারিত
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D5] align-top modern:divide-[#8A5E36]/25">
              {filteredSurahs.map((surah) => (
                <tr key={surah.number} className="transition-colors hover:bg-[#FBF9F4] modern:hover:bg-[#F5E4BE]/55">
                  <td className="px-4 py-4">{renderSurahIdentityCell(surah)}</td>
                  <td className="px-4 py-4">
                    {renderLines(getSurahTopicLines(surah, selectedTopicDef.id))}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenSurah(surah.number)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E5E0D5] bg-[#FBF9F4] px-3 text-xs font-semibold text-[#14533C] whitespace-nowrap hover:border-[#14533C] modern-push-cream modern:rounded-xl"
                    >
                      <span>পড়ুন</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : activePreset === 'allTopics' ? (
        /* All 20 Topics Complete Structured Directory */
        <div className="mt-6 space-y-6">
          {filteredSurahs.map((surah) => (
            <article
              key={surah.number}
              className="overflow-hidden rounded-xl border border-[#E5E0D5] bg-white transition-all duration-200 modern:rounded-[26px] modern-parchment-scroll modern-bouncy-card"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D5] bg-[#FBF9F4] px-5 py-4 modern:border-b-2 modern:border-[#281407] modern:bg-gradient-to-r modern:from-[#5D371B] modern:to-[#452710] modern:text-[#FFF8E7]">
                <div>
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="tabular-nums-bn font-serif-bn text-lg font-bold text-[#14533C] modern:text-[#FDE68A]">
                      {surah.banglaNumber}.
                    </span>
                    <h2 className="font-serif-bn text-xl font-bold text-[#1C1B18] modern:text-[#FFFDF5]">
                      {surah.nameBangla}
                    </h2>
                    <span className="font-arabic text-lg text-[#5C5850] modern:text-[#FDE68A]" lang="ar">
                      {surah.nameArabic}
                    </span>
                  </div>
                  <div className="tabular-nums-bn mt-1 text-xs text-[#5C5850] modern:text-[#F6DFB6]">
                    মুসহাফ অবস্থান: সূরা নং {surah.banglaNumber} · ক্রম:{' '}
                    {toBanglaDigits(surah.revelationOrder)} · শ্রেণিবিভাগ:{' '}
                    {surah.period} · আয়াত সংখ্যা: {surah.ayahCountBangla} · পৃষ্ঠা{' '}
                    {toBanglaDigits(surah.bookPageStart)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenSurah(surah.number)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#14533C] px-3.5 text-xs font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#0F402E] modern-push-amber modern:rounded-xl modern:font-bold"
                >
                  <span>পূর্ণ পাঠ খুলুন</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <dl className="grid divide-y divide-[#E5E0D5] md:grid-cols-2 md:divide-x modern:divide-[#8A5E36]/25">
                {QUERY_TOPIC_DEFINITIONS.map((def) => (
                  <div key={def.id} className="p-4 sm:px-5">
                    <dt className="font-serif-bn text-xs font-bold text-[#9A5B13] modern:text-[#6B3C0E]">
                      {def.label}
                    </dt>
                    <dd className="mt-1.5">
                      {renderLines(getSurahTopicLines(surah, def.id))}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      ) : (
        /* Multi-Column Preset Comparison Table */
        <div className="mt-6 overflow-x-auto rounded-xl border border-[#E5E0D5] bg-white modern:rounded-[26px] modern-parchment-scroll">
          {activePreset === 'overview' && (
            <table className="w-full min-w-[1040px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5E0D5] bg-[#F1EDE4] text-xs font-bold text-[#1C1B18] modern:border-b-2 modern:border-[#281407] modern:bg-gradient-to-r modern:from-[#5D371B] modern:to-[#452710] modern:text-[#FFF8E7]">
                  <th scope="col" className="w-56 px-4 py-3.5">
                    সূরা, অবস্থান, ক্রম ও আয়াত
                  </th>
                  <th scope="col" className="w-48 px-4 py-3.5">
                    অবতীর্ণের প্রেক্ষাপট
                  </th>
                  <th scope="col" className="w-60 px-4 py-3.5">
                    তারতীব বিন-নুযুল
                  </th>
                  <th scope="col" className="w-56 px-4 py-3.5">
                    তারতীব ফিল-মুসহাফ
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    মেজর থিম
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D5] align-top">
                {filteredSurahs.map((surah) => (
                  <tr key={surah.number} className="transition-colors hover:bg-[#FBF9F4] modern:hover:bg-[#F5E4BE]/55">
                    <td className="px-4 py-4">
                      {renderSurahIdentityCell(surah)}
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-[13px] font-medium leading-[1.6] text-[#1C1B18]">
                        {surah.revelationStage}
                      </p>
                      <p className="tabular-nums-bn mt-1 text-xs text-[#5C5850]">
                        পৃষ্ঠা {toBanglaDigits(surah.bookPageStart)}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(
                        getSurahTopicLines(surah, 'revelationOrderText')
                      )}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(
                        getSurahTopicLines(surah, 'mushafOrderText')
                      )}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(getSurahTopicLines(surah, 'majorThemes'))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activePreset === 'themesAndLinks' && (
            <table className="w-full min-w-[1060px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5E0D5] bg-[#F1EDE4] text-xs font-bold text-[#1C1B18] modern:border-b-2 modern:border-[#281407] modern:bg-gradient-to-r modern:from-[#5D371B] modern:to-[#452710] modern:text-[#FFF8E7]">
                  <th scope="col" className="w-52 px-4 py-3.5">
                    সূরা ও পরিচিতি
                  </th>
                  <th scope="col" className="w-64 px-4 py-3.5">
                    নামের রহস্য
                  </th>
                  <th scope="col" className="w-56 px-4 py-3.5">
                    সেন্ট্রাল থিম
                  </th>
                  <th scope="col" className="w-64 px-4 py-3.5">
                    শুরু-শেষ সম্পর্ক
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    অন্য সূরার সঙ্গে সম্পর্ক
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D5] align-top">
                {filteredSurahs.map((surah) => (
                  <tr key={surah.number} className="transition-colors hover:bg-[#FBF9F4] modern:hover:bg-[#F5E4BE]/55">
                    <td className="px-4 py-4">
                      {renderSurahIdentityCell(surah)}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(getSurahTopicLines(surah, 'nameOrigin'))}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(getSurahTopicLines(surah, 'centralTheme'))}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(
                        getSurahTopicLines(surah, 'startEndConnection')
                      )}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(
                        getSurahTopicLines(surah, 'otherSurahConnection')
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activePreset === 'contextAndVirtues' && (
            <table className="w-full min-w-[1080px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5E0D5] bg-[#F1EDE4] text-xs font-bold text-[#1C1B18] modern:border-b-2 modern:border-[#281407] modern:bg-gradient-to-r modern:from-[#5D371B] modern:to-[#452710] modern:text-[#FFF8E7]">
                  <th scope="col" className="w-52 px-4 py-3.5">
                    সূরা ও পরিচিতি
                  </th>
                  <th scope="col" className="w-72 px-4 py-3.5">
                    শানে নুযুল
                  </th>
                  <th scope="col" className="w-64 px-4 py-3.5">
                    সেগমেন্ট বিভাজন
                  </th>
                  <th scope="col" className="w-64 px-4 py-3.5">
                    ফজিলত
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    কজ অ্যান্ড ইফেক্ট
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D5] align-top">
                {filteredSurahs.map((surah) => (
                  <tr key={surah.number} className="transition-colors hover:bg-[#FBF9F4] modern:hover:bg-[#F5E4BE]/55">
                    <td className="px-4 py-4">
                      {renderSurahIdentityCell(surah)}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(getSurahTopicLines(surah, 'shaneNuzul'))}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(getSurahTopicLines(surah, 'segments'))}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(getSurahTopicLines(surah, 'fazilat'))}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(getSurahTopicLines(surah, 'causeAndEffect'))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activePreset === 'flowAndReflections' && (
            <table className="w-full min-w-[1080px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5E0D5] bg-[#F1EDE4] text-xs font-bold text-[#1C1B18] modern:border-b-2 modern:border-[#281407] modern:bg-gradient-to-r modern:from-[#5D371B] modern:to-[#452710] modern:text-[#FFF8E7]">
                  <th scope="col" className="w-52 px-4 py-3.5">
                    সূরা ও পরিচিতি
                  </th>
                  <th scope="col" className="w-64 px-4 py-3.5">
                    সূরার গতিপথ
                  </th>
                  <th scope="col" className="w-64 px-4 py-3.5">
                    আয়াতভিত্তিক ওভারভিউ
                  </th>
                  <th scope="col" className="w-64 px-4 py-3.5">
                    কেইস-স্টাডি
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    রিফ্লেকশনস / তাদাব্বুর
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D5] align-top">
                {filteredSurahs.map((surah) => (
                  <tr key={surah.number} className="transition-colors hover:bg-[#FBF9F4] modern:hover:bg-[#F5E4BE]/55">
                    <td className="px-4 py-4">
                      {renderSurahIdentityCell(surah)}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(getSurahTopicLines(surah, 'gotipoth'))}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(getSurahTopicLines(surah, 'overviewRows'))}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(getSurahTopicLines(surah, 'caseStudy'))}
                    </td>
                    <td className="px-4 py-4">
                      {renderLines(getSurahTopicLines(surah, 'reflections'))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </main>
  );
}
