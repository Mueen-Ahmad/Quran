import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Compass,
  ListOrdered,
} from 'lucide-react';
import type {
  FlowPathOrder,
  RevelationPeriod,
  SurahEntry,
} from '../types/surah';
import {
  buildFlowPathSurahs,
  getFlowPathModeInfo,
} from '../utils/flowPathHelpers';
import { toBanglaDigits } from '../utils/studyHelpers';
import { LeafSprig, WoodCornerPins } from './NatureAccents';

interface FlowPathViewProps {
  surahs: SurahEntry[];
  onOpenSurah: (surahNumber: number) => void;
}

export function FlowPathView({ surahs, onOpenSurah }: FlowPathViewProps) {
  const [order, setOrder] = useState<FlowPathOrder>('nuzul');
  const [periodFilter, setPeriodFilter] = useState<'all' | RevelationPeriod>(
    'all'
  );
  const [expandedOverviewIds, setExpandedOverviewIds] = useState<number[]>([]);

  const modeInfo = useMemo(() => getFlowPathModeInfo(order), [order]);

  const orderedSurahs = useMemo(
    () => buildFlowPathSurahs(surahs, order, periodFilter),
    [surahs, order, periodFilter]
  );

  const surahsWithOverviewIds = useMemo(
    () =>
      orderedSurahs
        .filter((s) => s.overviewRows && s.overviewRows.length > 0)
        .map((s) => s.number),
    [orderedSurahs]
  );

  const areAllOverviewsExpanded =
    surahsWithOverviewIds.length > 0 &&
    surahsWithOverviewIds.every((id) => expandedOverviewIds.includes(id));

  const toggleOverview = (surahNumber: number) => {
    setExpandedOverviewIds((prev) =>
      prev.includes(surahNumber)
        ? prev.filter((id) => id !== surahNumber)
        : [...prev, surahNumber]
    );
  };

  const toggleAllOverviews = () => {
    if (areAllOverviewsExpanded) {
      setExpandedOverviewIds([]);
    } else {
      setExpandedOverviewIds(surahsWithOverviewIds);
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-[#E5E0D5] pb-5 modern:border-b-2 modern:border-[#6D4523]/25">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-bn text-2xl font-bold text-[#14533C] sm:text-3xl modern:text-[#4A2B13]">
                ০৪. গতিপথ ও আয়াত ওভারভিউ — ধারাবাহিক পথ
              </h1>
              <LeafSprig className="h-8 w-10 shrink-0" />
            </div>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#5C5850] modern:text-[#5C442B]">
              সূরা মাআরিজ (৭০) থেকে সূরা নাস (১১৪) পর্যন্ত প্রতিটি সূরার সেন্ট্রাল থিম, গতিপথের ধাপ ও আয়াতভিত্তিক ওভারভিউ{' '}
              <strong className="font-semibold text-[#1C1B18] modern:text-[#4A2B13]">
                তারতীব বিন-নুযুল
              </strong>{' '}
              অথবা{' '}
              <strong className="font-semibold text-[#1C1B18] modern:text-[#4A2B13]">
                তারতীব ফিল-মুসহাফ
              </strong>{' '}
              অনুসারে পথ-আকারে দেখুন।
            </p>
          </div>
          <div className="tabular-nums-bn text-sm font-medium text-[#5C5850] modern:text-[#5C442B]">
            প্রদর্শিত সূরা:{' '}
            <span className="font-bold text-[#14533C] modern:text-[#276E32]">
              {toBanglaDigits(orderedSurahs.length)}
            </span>{' '}
            / {toBanglaDigits(surahs.length)}
          </div>
        </div>
      </div>

      {/* Order Switcher & Filter Toolbar */}
      <section
        aria-label="গতিপথের ক্রম ও ফিল্টার নির্বাচন"
        className="mt-6 flex flex-col gap-4 rounded-xl border border-[#E5E0D5] bg-[#FBF9F4] p-4 transition-all duration-200 sm:p-5 lg:flex-row lg:items-center lg:justify-between modern:rounded-[26px] modern-wood-board"
      >
        {/* Primary Order Switcher */}
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-[#5C5850] modern:text-[#4A2B13]">
            পথের ক্রম নির্বাচন করুন
          </div>
          <div
            role="tablist"
            aria-label="তারতীব বিন-নুযুল বা তারতীব ফিল-মুসহাফ নির্বাচন"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={order === 'nuzul'}
              onClick={() => setOrder('nuzul')}
              className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] sm:text-sm modern:rounded-xl ${
                order === 'nuzul'
                  ? 'bg-[#14533C] text-white font-semibold modern-push-green modern:font-bold'
                  : 'border border-[#E5E0D5] bg-white text-[#5C5850] hover:border-[#14533C]/40 hover:text-[#1C1B18] modern-push-cream'
              }`}
            >
              <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>তারতীব বিন-নুযুল (নাযিল ক্রম)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={order === 'mushaf'}
              onClick={() => setOrder('mushaf')}
              className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] sm:text-sm modern:rounded-xl ${
                order === 'mushaf'
                  ? 'bg-[#14533C] text-white font-semibold modern-push-green modern:font-bold'
                  : 'border border-[#E5E0D5] bg-white text-[#5C5850] hover:border-[#14533C]/40 hover:text-[#1C1B18] modern-push-cream'
              }`}
            >
              <ListOrdered className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>তারতীব ফিল-মুসহাফ (মুসহাফ বিন্যাস)</span>
            </button>
          </div>
        </div>

        {/* Period Filter + Global Overview Toggle */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="শ্রেণিবিভাগ ফিল্টার"
            className="inline-flex h-10 items-center gap-1 rounded-lg bg-[#EDE8DD] p-1 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#E7D4AB]"
          >
            {(['all', 'মাক্কি', 'মাদানি'] as const).map((period) => {
              const active = periodFilter === period;
              return (
                <button
                  key={period}
                  type="button"
                  onClick={() => setPeriodFilter(period)}
                  className={`h-full rounded-md px-3 text-xs font-medium whitespace-nowrap transition-all duration-200 modern:rounded-lg ${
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

          <button
            type="button"
            onClick={toggleAllOverviews}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#D9D3C7] bg-white px-3.5 text-xs font-semibold text-[#14533C] whitespace-nowrap transition-all duration-200 hover:border-[#14533C] modern-push-amber modern:rounded-xl modern:font-bold"
          >
            {areAllOverviewsExpanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {areAllOverviewsExpanded
                ? 'সব আয়াত ওভারভিউ বন্ধ করুন'
                : 'সব আয়াত ওভারভিউ খুলুন'}
            </span>
          </button>
        </div>
      </section>

      {/* Trailhead Plaque */}
      <div className="mt-8 flex flex-col items-center">
        <div className="relative flex w-full max-w-2xl flex-col items-center justify-center rounded-xl border border-[#14533C]/25 bg-[#14533C] px-6 py-5 text-center text-white transition-all duration-200 sm:px-9 sm:py-6 modern:rounded-[26px] modern-wood-plaque modern-bouncy-card modern:text-[#FFF8E7]">
          <WoodCornerPins />
          <LeafSprig className="absolute -right-1 -top-1 h-10 w-12 rotate-12" />
          <div className="text-xs font-medium text-white/80 modern:text-[#F6DFB6]">
            {order === 'nuzul'
              ? 'তারতীব বিন-নুযুল পথ'
              : 'তারতীব ফিল-মুসহাফ পথ'}
          </div>
          <h2 className="font-serif-bn mt-1.5 text-lg font-bold sm:text-xl modern:text-[#FDE68A]">
            {modeInfo.title}
          </h2>
          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-white/85 sm:text-sm modern:text-[#F6DFB6]">
            {modeInfo.subtitle}
          </p>
        </div>

        {/* Trailhead Stem */}
        <div
          aria-hidden="true"
          className="h-8 w-1 border-l-2 border-dashed border-[#14533C]/40 modern:border-l-[3.5px] modern:border-[#8A5E36]/80"
        />
      </div>

      {/* Vertical Winding Path of Surahs */}
      <div className="relative pb-6">
        {/* Continuous Path Spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-[21px] top-4 border-l-2 border-dashed border-[#14533C]/35 md:left-1/2 md:-translate-x-1/2 modern:border-l-[3.5px] modern:border-[#8A5E36]/75"
        />

        <ol className="space-y-6 sm:space-y-8" aria-label={modeInfo.title}>
          {orderedSurahs.map((surah, idx) => {
            const isEven = idx % 2 === 0;
            const milestoneDigits =
              order === 'nuzul'
                ? toBanglaDigits(surah.revelationOrder)
                : surah.banglaNumber;
            const orderDescription =
              order === 'nuzul'
                ? surah.revelationOrderText
                : surah.mushafOrderText;
            const isOverviewExpanded = expandedOverviewIds.includes(
              surah.number
            );
            const hasOverviewRows =
              surah.overviewRows && surah.overviewRows.length > 0;

            return (
              <li
                key={surah.number}
                className={`relative pl-14 md:flex md:items-center md:pl-0 ${
                  isEven ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Circular Stepping-Stone Milestone */}
                <div
                  aria-hidden="true"
                  className={`tabular-nums-bn font-serif-bn absolute left-0 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 text-sm font-bold md:left-1/2 md:top-1/2 md:h-12 md:w-12 md:-translate-x-1/2 md:-translate-y-1/2 ${
                    isEven
                      ? 'border-[#14533C] bg-[#14533C] text-white modern:border-[2.5px] modern:border-[#17451F] modern:bg-gradient-to-b modern:from-[#499C54] modern:to-[#276E32] modern:text-white modern:shadow-[0_4px_0_#17451F]'
                      : 'border-[#9A5B13] bg-[#FBF6EC] text-[#9A5B13] modern:border-[2.5px] modern:border-[#78350F] modern:bg-gradient-to-b modern:from-[#FCD34D] modern:to-[#F59E0B] modern:text-[#361904] modern:shadow-[0_4px_0_#78350F]'
                  }`}
                >
                  {milestoneDigits}
                </div>

                {/* Horizontal Branch Connector on Desktop */}
                <div
                  aria-hidden="true"
                  className={`hidden md:block absolute top-1/2 w-12 -translate-y-1/2 border-t-2 border-dashed border-[#14533C]/35 modern:border-t-[3px] modern:border-[#8A5E36]/75 ${
                    isEven ? 'right-1/2 mr-6' : 'left-1/2 ml-6'
                  }`}
                />

                {/* Path Card */}
                <article
                  className={`relative w-full rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 md:w-[calc(50%-3.25rem)] modern:rounded-[24px] modern:pt-6 modern-bouncy-card ${
                    isEven ? 'modern-cartoon-card' : 'modern-parchment-scroll'
                  }`}
                >
                  <LeafSprig
                    className={`absolute -top-2.5 h-7 w-9 opacity-85 ${
                      isEven ? 'right-4' : 'left-4 -scale-x-100'
                    }`}
                  />

                  {/* Card Header: Order Meta + Surah Identity + Open Button */}
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5E0D5] pb-3.5 modern:border-[#8A5E36]/25">
                    <div className="min-w-0">
                      <div className="tabular-nums-bn text-xs font-medium text-[#5C5850] modern:font-semibold modern:text-[#6B4E31]">
                        ধাপ {toBanglaDigits(idx + 1)} ·{' '}
                        {order === 'nuzul'
                          ? `নাযিল ক্রম ${toBanglaDigits(surah.revelationOrder)} · সূরা ${surah.banglaNumber}`
                          : `সূরা ${surah.banglaNumber} · নাযিল ক্রম ${toBanglaDigits(surah.revelationOrder)}`}{' '}
                        · {surah.period} · {surah.ayahCountBangla} আয়াত
                      </div>
                      <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                        <h3 className="font-serif-bn text-lg font-bold text-[#14533C] sm:text-xl modern:text-[#3A220F]">
                          {surah.nameBangla}
                        </h3>
                        <span
                          className="font-arabic text-lg text-[#5C5850] modern:text-[#276E32]"
                          lang="ar"
                        >
                          {surah.nameArabic}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenSurah(surah.number)}
                      className="group inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-[#E5E0D5] bg-[#FBF9F4] px-3 text-xs font-semibold text-[#14533C] whitespace-nowrap transition-all duration-200 hover:border-[#14533C] modern-push-cream modern:rounded-xl"
                    >
                      <span>পূর্ণ পাঠ</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 modern:group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Active Order Context */}
                  <p className="mt-3 text-xs leading-[1.7] text-[#5C5850] sm:text-[13px] modern:text-[#4B3621]">
                    {orderDescription}
                  </p>

                  {/* Central Theme */}
                  {surah.centralTheme ? (
                    <div className="mt-3 rounded-lg border border-[#14533C]/15 bg-[#F4F8F6] px-3.5 py-2.5 modern:rounded-xl modern:border-[#6D4523]/25 modern:bg-[#FFF9EB]/85">
                      <div className="text-[11px] font-semibold text-[#14533C] modern:text-[#6B3C0E]">
                        সেন্ট্রাল থিম
                      </div>
                      <div className="font-serif-bn mt-0.5 text-sm font-bold text-[#1C1B18] modern:text-[#3A220F]">
                        {surah.centralTheme}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 rounded-lg border border-[#E5E0D5] bg-[#FBF9F4] px-3.5 py-2.5 modern:rounded-xl modern:border-[#6D4523]/25 modern:bg-[#FFF9EB]/85">
                      <div className="text-[11px] font-semibold text-[#9A5B13] modern:text-[#6B3C0E]">
                        মেজর থিম
                      </div>
                      <div className="mt-0.5 text-xs leading-relaxed font-medium text-[#1C1B18] modern:text-[#3A220F]">
                        {surah.majorThemes.join(' · ')}
                      </div>
                    </div>
                  )}

                  {/* Gotipoth Mini Path inside Card */}
                  {surah.gotipoth && surah.gotipoth.length > 0 && (
                    <div className="mt-4 space-y-2.5">
                      <div className="font-serif-bn text-xs font-bold text-[#1C1B18] modern:text-[#4A2B13]">
                        সূরার গতিপথ
                      </div>
                      <ol className="space-y-2">
                        {surah.gotipoth.map((step) => (
                          <li
                            key={step.step}
                            className="flex items-start gap-2.5 text-xs leading-[1.65] sm:text-[13px]"
                          >
                            <span className="tabular-nums-bn font-serif-bn mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14533C]/12 text-[11px] font-bold text-[#14533C] modern:border modern:border-[#6D4523]/40 modern:bg-[#F5E4BE] modern:text-[#4A2B13]">
                              {toBanglaDigits(step.step)}
                            </span>
                            <div className="min-w-0">
                              <span className="font-semibold text-[#1C1B18] modern:text-[#3A220F]">
                                {step.title}:
                              </span>{' '}
                              <span className="text-[#3B3832] modern:text-[#2D2419]">
                                {step.description}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Ayah Overview Expandable Section */}
                  {hasOverviewRows && surah.overviewRows && (
                    <div className="mt-4 border-t border-[#E5E0D5] pt-3 modern:border-[#8A5E36]/25">
                      <button
                        type="button"
                        onClick={() => toggleOverview(surah.number)}
                        aria-expanded={isOverviewExpanded}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#E5E0D5] bg-[#FBF9F4] px-3 text-xs font-semibold text-[#14533C] transition-all hover:border-[#14533C] modern-push-cream modern:rounded-xl"
                      >
                        {isOverviewExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        )}
                        <span>
                          আয়াতভিত্তিক ওভারভিউ ({toBanglaDigits(surah.overviewRows.length)} অংশ)
                        </span>
                      </button>

                      {isOverviewExpanded && (
                        <div className="mt-3 overflow-hidden rounded-lg border border-[#E5E0D5] bg-white modern:rounded-xl modern:border-[2px] modern:border-[#6D4523]/55">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-[#E5E0D5] bg-[#F1EDE4] modern:border-b-2 modern:border-[#281407] modern:bg-gradient-to-r modern:from-[#5D371B] modern:to-[#452710]">
                                <th
                                  scope="col"
                                  className="w-20 px-3 py-2 font-bold text-[#14533C] modern:text-[#FDE68A]"
                                >
                                  আয়াত
                                </th>
                                <th
                                  scope="col"
                                  className="px-3 py-2 font-bold text-[#1C1B18] modern:text-[#FFF8E7]"
                                >
                                  মূল বক্তব্য
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E5E0D5] modern:divide-[#8A5E36]/25">
                              {surah.overviewRows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="align-top modern:bg-[#FFFDF7]"
                                >
                                  <td className="tabular-nums-bn px-3 py-2 font-semibold text-[#14533C] modern:font-bold modern:text-[#235F2D]">
                                    {row.ayahRange}
                                  </td>
                                  <td className="px-3 py-2 leading-[1.6] text-[#292622] modern:text-[#2D2419]">
                                    {row.summary}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}
