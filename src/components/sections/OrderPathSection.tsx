import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
} from 'lucide-react';
import type { SurahEntry } from '../../types/surah';
import {
  buildOrderPathNodes,
  getOrderNeighbors,
  slicePathWindow,
  type OrderPathKind,
} from '../../utils/orderPathHelpers';
import { toBanglaDigits } from '../../utils/studyHelpers';
import { LeafSprig, WoodCornerPins } from '../NatureAccents';

interface OrderPathSectionProps {
  surah: SurahEntry;
  surahs: readonly SurahEntry[];
  studiedNumbers: readonly number[];
  onSelectSurah: (surahNumber: number) => void;
  defaultExpanded?: boolean;
}

type PathViewMode = 'both' | 'nuzul' | 'mushaf';

export function OrderPathSection({
  surah,
  surahs,
  studiedNumbers,
  onSelectSurah,
  defaultExpanded = false,
}: OrderPathSectionProps) {
  const [pathMode, setPathMode] = useState<PathViewMode>('both');
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const nuzulNodes = useMemo(
    () => buildOrderPathNodes(surahs, 'nuzul', surah.number, studiedNumbers),
    [surahs, surah.number, studiedNumbers]
  );

  const mushafNodes = useMemo(
    () => buildOrderPathNodes(surahs, 'mushaf', surah.number, studiedNumbers),
    [surahs, surah.number, studiedNumbers]
  );

  const renderPathTrack = (kind: OrderPathKind) => {
    const isNuzul = kind === 'nuzul';
    const nodes = isNuzul ? nuzulNodes : mushafNodes;
    const neighbors = getOrderNeighbors(nodes, surah.number);
    const windowInfo = slicePathWindow(nodes, surah.number, 5);
    const displayedNodes = isExpanded ? nodes : windowInfo.visibleNodes;

    const trackTitle = isNuzul
      ? 'তারতীব বিন-নুযুল পথ'
      : 'তারতীব ফিল-মুসহাফ পথ';
    const trackSubtitle = isNuzul
      ? 'নাযিলের ধারাবাহিকতা অনুযায়ী পথ'
      : 'কুরআনের মুসহাফ বিন্যাস অনুযায়ী পথ';
    const currentOrderText = isNuzul
      ? surah.revelationOrderText
      : surah.mushafOrderText;

    return (
      <div key={kind} className="space-y-4">
        {/* Track Trailhead Plaque */}
        <div
          className={`relative overflow-hidden rounded-xl border p-5 transition-all duration-200 modern:rounded-[26px] modern-wood-plaque modern-bouncy-card modern:px-7 modern:py-6 modern:text-[#FFF8E7] ${
            isNuzul
              ? 'border-[#14533C]/25 bg-[#F4F8F6]'
              : 'border-[#9A5B13]/25 bg-[#FBF6EC]'
          }`}
        >
          <WoodCornerPins />
          <LeafSprig className="absolute -right-1 -top-1 h-9 w-11 rotate-12 opacity-90" />

          <div className="relative z-10 space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 modern:pr-6">
              <div>
                <h3
                  className={`font-serif-bn text-lg font-bold modern:text-[#FDE68A] ${
                    isNuzul ? 'text-[#14533C]' : 'text-[#9A5B13]'
                  }`}
                >
                  {trackTitle}
                </h3>
                <p className="text-xs font-medium text-[#5C5850] modern:text-[#F6DFB6]">
                  {trackSubtitle}
                </p>
              </div>
              <span className="tabular-nums-bn text-xs font-semibold text-[#1C1B18] modern:text-[#FFFDF5]">
                ধাপ {toBanglaDigits(neighbors.current?.position ?? 1)} /{' '}
                {toBanglaDigits(nodes.length)}
              </span>
            </div>

            <p className="text-sm leading-[1.75] text-[#292622] modern:text-[#FFF8E7]/95">
              {currentOrderText}
            </p>

            {/* Quick Neighbor Jumps along this specific order */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E0D5] pt-3 modern:border-[#FDE68A]/20">
              <button
                type="button"
                disabled={!neighbors.prev}
                onClick={() =>
                  neighbors.prev && onSelectSurah(neighbors.prev.surah.number)
                }
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#D9D3C7] bg-white px-2.5 text-xs font-medium text-[#1C1B18] transition-all hover:border-[#14533C] hover:text-[#14533C] disabled:cursor-not-allowed disabled:opacity-40 modern-push-wood modern:rounded-xl"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {neighbors.prev
                    ? `আগে: ${neighbors.prev.surah.shortName}`
                    : 'শুরুর ধাপ'}
                </span>
              </button>

              <button
                type="button"
                disabled={!neighbors.next}
                onClick={() =>
                  neighbors.next && onSelectSurah(neighbors.next.surah.number)
                }
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#D9D3C7] bg-white px-2.5 text-xs font-medium text-[#1C1B18] transition-all hover:border-[#14533C] hover:text-[#14533C] disabled:cursor-not-allowed disabled:opacity-40 modern-push-wood modern:rounded-xl"
              >
                <span>
                  {neighbors.next
                    ? `পরে: ${neighbors.next.surah.shortName}`
                    : 'শেষ ধাপ'}
                </span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Trail Steps */}
        <div className="relative pl-1">
          {!isExpanded && windowInfo.hasBefore && (
            <div className="mb-3 flex items-center gap-3 pl-2">
              <div
                aria-hidden="true"
                className="h-6 w-5 border-l-2 border-dashed border-[#D4CEC1] modern:border-l-[3.5px] modern:border-[#8A5E36]/75"
              />
              <button
                type="button"
                onClick={() => setIsExpanded(true)}
                className="tabular-nums-bn inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#D9D3C7] bg-[#FBF9F4] px-3 text-xs font-semibold text-[#14533C] transition-all hover:border-[#14533C] modern-push-cream modern:rounded-xl"
              >
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  আগে আরও {toBanglaDigits(windowInfo.hiddenBeforeCount)}টি সূরা দেখুন
                </span>
              </button>
            </div>
          )}

          <div className="relative">
            {/* Vertical dashed trail spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 left-[19px] top-5 border-l-2 border-dashed border-[#D4CEC1] modern:border-l-[3.5px] modern:border-[#8A5E36]/75"
            />

            <ol
              className="space-y-3 modern:space-y-4"
              aria-label={trackTitle}
            >
              {displayedNodes.map((node) => {
                const currentCardClass = isNuzul
                  ? 'border-[#14533C] bg-[#F4F8F6] ring-1 ring-[#14533C]/20 modern-cartoon-card'
                  : 'border-[#9A5B13] bg-[#FBF6EC] ring-1 ring-[#9A5B13]/20 modern-cartoon-amber';

                const defaultCardClass =
                  'border-[#E5E0D5] bg-white hover:border-[#14533C]/50 modern-parchment-scroll';

                const currentStoneClass = isNuzul
                  ? 'border-[#14533C] bg-[#14533C] text-white modern:border-[#17451F] modern:bg-gradient-to-b modern:from-[#499C54] modern:to-[#276E32] modern:text-white modern:shadow-[0_3px_0_#17451F]'
                  : 'border-[#9A5B13] bg-[#9A5B13] text-white modern:border-[#78350F] modern:bg-gradient-to-b modern:from-[#FCD34D] modern:to-[#F59E0B] modern:text-[#361904] modern:shadow-[0_3px_0_#78350F]';

                return (
                  <li key={node.surah.number} className="relative pl-12">
                    {/* Stepping Stone Node */}
                    <span
                      aria-hidden="true"
                      className={`tabular-nums-bn font-serif-bn absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-bold transition-transform duration-200 ${
                        node.isCurrent
                          ? `${currentStoneClass} scale-105`
                          : node.isStudied
                          ? 'border-[#14533C]/45 bg-[#F4F8F6] text-[#14533C] modern:border-[#2D5A36] modern:bg-[#E7F4E4] modern:text-[#235F2D] modern:shadow-[0_2px_0_#1F4126]'
                          : 'border-[#D4CEC1] bg-white text-[#5C5850] modern:border-[#8A5E36] modern:bg-[#FFF9E8] modern:text-[#4A2B13] modern:shadow-[0_2px_0_#6E4825]'
                      }`}
                    >
                      {toBanglaDigits(node.position)}
                    </span>

                    {/* Horizontal dashed twig connector */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-10 top-1/2 w-2 -translate-y-1/2 border-t-2 border-dashed border-[#D4CEC1] modern:border-t-[3px] modern:border-[#8A5E36]/75"
                    />

                    <button
                      type="button"
                      onClick={() => onSelectSurah(node.surah.number)}
                      aria-current={node.isCurrent ? 'step' : undefined}
                      className={`group flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] modern:rounded-[20px] modern:px-4 modern:py-3.5 modern-bouncy-card ${
                        node.isCurrent ? currentCardClass : defaultCardClass
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="tabular-nums-bn flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#5C5850] modern:text-[#6B4E31]">
                          <span
                            className={
                              node.isCurrent
                                ? isNuzul
                                  ? 'text-[#14533C] modern:text-[#235F2D]'
                                  : 'text-[#9A5B13] modern:text-[#78350F]'
                                : 'text-[#1C1B18] modern:text-[#4A2B13]'
                            }
                          >
                            {node.orderBadge}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {isNuzul
                              ? `সূরা নং ${node.surah.banglaNumber}`
                              : `নাযিল ক্রম ${toBanglaDigits(node.surah.revelationOrder)}`}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{node.surah.period}</span>
                        </div>

                        <div className="mt-1 flex flex-wrap items-baseline gap-2">
                          <span className="font-serif-bn text-base font-bold text-[#1C1B18] modern:text-[#2D1A0B]">
                            {node.surah.nameBangla}
                          </span>
                          <span
                            className="font-arabic text-sm text-[#5C5850] modern:text-[#276E32]"
                            lang="ar"
                          >
                            {node.surah.nameArabic}
                          </span>
                        </div>

                        {node.surah.centralTheme && (
                          <p className="mt-0.5 truncate text-xs text-[#5C5850] modern:text-[#5C442B]">
                            {node.surah.centralTheme}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {node.isStudied && (
                          <CheckCircle2
                            className="h-4 w-4 text-[#14533C] modern:text-[#276E32]"
                            aria-label="অধ্যয়ন সম্পন্ন"
                          />
                        )}
                        {node.isCurrent ? (
                          <span
                            className={`text-xs font-bold ${
                              isNuzul
                                ? 'text-[#14533C] modern:text-[#235F2D]'
                                : 'text-[#9A5B13] modern:text-[#78350F]'
                            }`}
                          >
                            বর্তমান
                          </span>
                        ) : (
                          <ArrowRight
                            className="h-4 w-4 text-[#736E64] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#14533C] modern:text-[#6D4523]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {!isExpanded && windowInfo.hasAfter && (
            <div className="mt-3 flex items-center gap-3 pl-2">
              <div
                aria-hidden="true"
                className="h-6 w-5 border-l-2 border-dashed border-[#D4CEC1] modern:border-l-[3.5px] modern:border-[#8A5E36]/75"
              />
              <button
                type="button"
                onClick={() => setIsExpanded(true)}
                className="tabular-nums-bn inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#D9D3C7] bg-[#FBF9F4] px-3 text-xs font-semibold text-[#14533C] transition-all hover:border-[#14533C] modern-push-cream modern:rounded-xl"
              >
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  পরে আরও {toBanglaDigits(windowInfo.hiddenAfterCount)}টি সূরা দেখুন
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section
      aria-labelledby="section-order-path-heading"
      className="space-y-7"
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#E5E0D5] pb-3 modern:border-b-2 modern:border-[#6D4523]/25">
        <div>
          <h2
            id="section-order-path-heading"
            className="font-serif-bn text-xl font-bold text-[#14533C] sm:text-2xl modern:text-[#4A2B13]"
          >
            ০৪খ. তারতীব বিন-নুযুল ও তারতীব ফিল-মুসহাফ পথ
          </h2>
          <p className="mt-1 text-sm text-[#5C5850] modern:text-[#5C442B]">
            “{surah.nameBangla}” নাযিলের ধারাবাহিকতা ও মুসহাফের অবস্থান অনুযায়ী ১১৪টি সূরার (১–১১৪) গতিপথ। যেকোনো ধাপে ক্লিক করে সেই সূরায় যেতে পারবেন।
          </p>
        </div>
        <LeafSprig className="h-8 w-10 shrink-0" />
      </div>

      {/* Mode & Expand Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E0D5] bg-[#FBF9F4] p-3.5 sm:p-4 modern:rounded-[24px] modern-wood-board">
        <div
          role="group"
          aria-label="তারতীব পথের ধরন নির্বাচন"
          className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EDE8DD] p-1 modern:gap-2 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#E7D4AB] modern:p-2"
        >
          {(
            [
              { id: 'both', label: 'উভয় পথ পাশাপাশি' },
              { id: 'nuzul', label: 'তারতীব বিন-নুযুল' },
              { id: 'mushaf', label: 'তারতীব ফিল-মুসহাফ' },
            ] as const
          ).map((item) => {
            const active = pathMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setPathMode(item.id)}
                className={`h-8 rounded-md px-3 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14533C] modern:rounded-lg ${
                  active
                    ? 'bg-white text-[#14533C] font-semibold shadow-xs modern-push-green modern:font-bold'
                    : 'text-[#5C5850] hover:text-[#1C1B18] modern-push-cream'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((prev) => !prev)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D9D3C7] bg-white px-3.5 text-xs font-semibold text-[#1C1B18] whitespace-nowrap transition-all hover:border-[#14533C] hover:text-[#14533C] modern-push-amber modern:rounded-xl modern:font-bold"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {isExpanded
              ? 'সংক্ষিপ্ত পথ দেখুন (৫ ধাপ)'
              : 'সম্পূর্ণ ১১৪ সূরার পথ দেখুন'}
          </span>
        </button>
      </div>

      {/* Path Grid */}
      <div
        className={
          pathMode === 'both' ? 'grid gap-6 lg:grid-cols-2' : 'space-y-6'
        }
      >
        {(pathMode === 'both' || pathMode === 'nuzul') &&
          renderPathTrack('nuzul')}
        {(pathMode === 'both' || pathMode === 'mushaf') &&
          renderPathTrack('mushaf')}
      </div>
    </section>
  );
}
