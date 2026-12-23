import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpRight,
  GitBranch,
  Link2,
  Network,
  Search,
  Sparkles,
} from 'lucide-react';
import type { ResearchTab, SurahEntry } from '../types/surah';
import {
  buildConnectionChains,
  buildThemeClusters,
  compareSurahs,
} from '../utils/researchHelpers';
import { toBanglaDigits } from '../utils/studyHelpers';
import { LeafSprig } from './NatureAccents';

interface ResearchViewProps {
  surahs: SurahEntry[];
  initialTab?: ResearchTab;
  initialComparePair?: [number, number];
  onOpenSurah: (surahNumber: number) => void;
}

const COMPARE_PRESETS: Array<{ label: string; pair: [number, number] }> = [
  { label: 'ফাতিহা বনাম বাকারা', pair: [1, 2] },
  { label: 'মুমিন বনাম যুমার', pair: [40, 39] },
  { label: 'কাহফ বনাম মারইয়াম', pair: [18, 19] },
  { label: 'আহযাব বনাম নূর', pair: [33, 24] },
  { label: 'ফালাক বনাম নাস', pair: [113, 114] },
];

export function ResearchView({
  surahs,
  initialTab = 'compare',
  initialComparePair = [1, 2],
  onOpenSurah,
}: ResearchViewProps) {
  const [activeTab, setActiveTab] = useState<ResearchTab>(initialTab);
  const [leftNum, setLeftNum] = useState<number>(initialComparePair[0]);
  const [rightNum, setRightNum] = useState<number>(initialComparePair[1]);
  const [selectedClusterId, setSelectedClusterId] = useState<string>('tawhid');
  const [clusterSearch, setClusterSearch] = useState('');

  const byNumber = useMemo(() => {
    const map = new Map<number, SurahEntry>();
    for (const s of surahs) map.set(s.number, s);
    return map;
  }, [surahs]);

  const leftSurah = byNumber.get(leftNum) ?? surahs[0];
  const rightSurah = byNumber.get(rightNum) ?? surahs[1] ?? surahs[0];

  const comparison = useMemo(
    () => compareSurahs(leftSurah, rightSurah, surahs),
    [leftSurah, rightSurah, surahs]
  );

  const clusters = useMemo(() => buildThemeClusters(surahs), [surahs]);

  const activeCluster = useMemo(
    () =>
      clusters.find((c) => c.cluster.id === selectedClusterId) ?? clusters[0],
    [clusters, selectedClusterId]
  );

  const filteredClusterSurahs = useMemo(() => {
    const q = clusterSearch.trim().toLowerCase();
    if (!q) return activeCluster.surahs;
    return activeCluster.surahs.filter(
      (s) =>
        s.nameBangla.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q) ||
        s.banglaNumber.includes(q) ||
        String(s.number).includes(q) ||
        (s.centralTheme ?? '').toLowerCase().includes(q) ||
        s.majorThemes.some((t) => t.toLowerCase().includes(q))
    );
  }, [activeCluster, clusterSearch]);

  const chains = useMemo(() => buildConnectionChains(surahs, 4).slice(0, 6), [surahs]);

  // Compute radial SVG positions for up to 12 surahs inside the selected cluster
  const graphNodes = useMemo(() => {
    const nodes = activeCluster.surahs.slice(0, 12);
    const cx = 320;
    const cy = 155;
    const rx = 235;
    const ry = 108;
    const positions = new Map<number, { x: number; y: number }>();

    nodes.forEach((s, idx) => {
      const angle = (idx / Math.max(1, nodes.length)) * Math.PI * 2 - Math.PI / 2;
      positions.set(s.number, {
        x: cx + rx * Math.cos(angle),
        y: cy + ry * Math.sin(angle),
      });
    });

    const nodeSet = new Set(nodes.map((n) => n.number));
    const edges = activeCluster.internalLinks.filter(
      (e) => nodeSet.has(e.from) && nodeSet.has(e.to)
    );

    return { nodes, positions, edges };
  }, [activeCluster]);

  const handleOpenCompare = (a: number, b: number) => {
    setLeftNum(a);
    setRightNum(b);
    setActiveTab('compare');
  };

  const handleSwap = () => {
    setLeftNum(rightNum);
    setRightNum(leftNum);
  };

  const accentBadge = (accent: 'emerald' | 'amber' | 'sky') => {
    if (accent === 'amber') {
      return 'bg-[#9A5B13]/12 text-[#854D0E] dark:bg-amber-400/15 dark:text-amber-300';
    }
    if (accent === 'sky') {
      return 'bg-sky-700/10 text-sky-900 dark:bg-sky-400/15 dark:text-sky-300';
    }
    return 'bg-[#14533C]/10 text-[#14533C] dark:bg-emerald-400/15 dark:text-emerald-300';
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E5E0D5] pb-5 modern:border-b-2 modern:border-[#6D4523]/25">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-bn text-2xl font-bold text-[#14533C] sm:text-3xl modern:text-[#4A2B13] dark:modern:text-amber-200">
                গবেষণাগার — তুলনা ও থিম ম্যাপ
              </h1>
              <LeafSprig className="h-8 w-10 shrink-0" />
            </div>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#5C5850] modern:text-[#5C442B] dark:modern:text-[#C8BFA8]">
              পাশাপাশি যেকোনো দুটি সূরার গভীর তুলনা করুন এবং ১১৪টি সূরার বিষয়ভিত্তিক থিম ক্লাস্টার ও আন্তঃসূরা সংযোগ ম্যাপ ঘুরে দেখুন।
            </p>
          </div>

          <div
            role="tablist"
            aria-label="গবেষণা মোড"
            className="inline-flex rounded-lg bg-[#EDE8DD] p-1 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#E7D4AB]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'compare'}
              onClick={() => setActiveTab('compare')}
              className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-xs font-semibold whitespace-nowrap transition-all sm:text-sm modern:rounded-lg ${
                activeTab === 'compare'
                  ? 'bg-white text-[#14533C] shadow-xs modern-push-green'
                  : 'text-[#5C5850] hover:text-[#1C1B18] modern:text-[#4B311A]'
              }`}
            >
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              <span>তুলনা মোড</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'themes'}
              onClick={() => setActiveTab('themes')}
              className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3.5 text-xs font-semibold whitespace-nowrap transition-all sm:text-sm modern:rounded-lg ${
                activeTab === 'themes'
                  ? 'bg-white text-[#14533C] shadow-xs modern-push-green'
                  : 'text-[#5C5850] hover:text-[#1C1B18] modern:text-[#4B311A]'
              }`}
            >
              <Network className="h-4 w-4" aria-hidden="true" />
              <span>থিম ও আন্তঃসম্পর্ক ম্যাপ</span>
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: SIDE-BY-SIDE COMPARE */}
      {activeTab === 'compare' && (
        <div className="mt-6 space-y-6">
          {/* Selector Bar */}
          <section className="rounded-xl border border-[#E5E0D5] bg-[#FBF9F4] p-4 sm:p-5 modern:rounded-[26px] modern-wood-board">
            <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-end">
              <div>
                <label
                  htmlFor="compare-left-select"
                  className="mb-1.5 block text-xs font-semibold text-[#1C1B18]"
                >
                  প্রথম সূরা নির্বাচন করুন
                </label>
                <select
                  id="compare-left-select"
                  value={leftNum}
                  onChange={(e) => setLeftNum(Number(e.target.value))}
                  className="h-11 w-full rounded-lg border border-[#D9D3C7] bg-white px-3 text-sm font-medium text-[#1C1B18] focus:border-[#14533C] focus:outline-none focus:ring-2 focus:ring-[#14533C]/15 modern:rounded-xl modern:border-2 modern:border-[#6D4523]"
                >
                  {surahs.map((s) => (
                    <option key={s.number} value={s.number}>
                      {s.banglaNumber}. {s.nameBangla} ({s.period} · {s.ayahCountBangla} আয়াত)
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleSwap}
                title="অবস্থান বদল করুন"
                aria-label="দুটি সূরার অবস্থান অদলবদল করুন"
                className="inline-flex h-11 w-11 items-center justify-center justify-self-center rounded-lg border border-[#D9D3C7] bg-white text-[#14533C] transition-all hover:bg-[#EDE8DD] modern-push-cream modern:rounded-xl"
              >
                <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div>
                <label
                  htmlFor="compare-right-select"
                  className="mb-1.5 block text-xs font-semibold text-[#1C1B18]"
                >
                  দ্বিতীয় সূরা নির্বাচন করুন
                </label>
                <select
                  id="compare-right-select"
                  value={rightNum}
                  onChange={(e) => setRightNum(Number(e.target.value))}
                  className="h-11 w-full rounded-lg border border-[#D9D3C7] bg-white px-3 text-sm font-medium text-[#1C1B18] focus:border-[#14533C] focus:outline-none focus:ring-2 focus:ring-[#14533C]/15 modern:rounded-xl modern:border-2 modern:border-[#6D4523]"
                >
                  {surahs.map((s) => (
                    <option key={s.number} value={s.number}>
                      {s.banglaNumber}. {s.nameBangla} ({s.period} · {s.ayahCountBangla} আয়াত)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Presets */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#5C5850]">দ্রুত তুলনা:</span>
              {COMPARE_PRESETS.map((preset) => {
                const isActive =
                  leftNum === preset.pair[0] && rightNum === preset.pair[1];
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setLeftNum(preset.pair[0]);
                      setRightNum(preset.pair[1]);
                    }}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-all ${
                      isActive
                        ? 'border-[#14533C] bg-[#14533C] text-white'
                        : 'border-[#D9D3C7] bg-white text-[#5C5850] hover:border-[#14533C] hover:text-[#14533C]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Delta KPI Strip */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-4 modern:rounded-2xl modern-cartoon-card">
              <div className="text-xs text-[#5C5850]">আয়াতের পার্থক্য</div>
              <div className="tabular-nums-bn font-serif-bn mt-1 text-xl font-bold text-[#14533C]">
                {comparison.ayahDeltaBangla} আয়াত
              </div>
              <div className="mt-1 text-xs text-[#5C5850]">
                {leftSurah.ayahCountBangla} বনাম {rightSurah.ayahCountBangla}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0D5] bg-white p-4 modern:rounded-2xl modern-cartoon-amber">
              <div className="text-xs text-[#5C5850]">নাযিল ক্রমের ব্যবধান</div>
              <div className="tabular-nums-bn font-serif-bn mt-1 text-xl font-bold text-[#9A5B13]">
                {comparison.revelationGapBangla} ধাপ
              </div>
              <div className="mt-1 text-xs text-[#5C5850]">
                ক্রম {toBanglaDigits(leftSurah.revelationOrder)} বনাম{' '}
                {toBanglaDigits(rightSurah.revelationOrder)}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0D5] bg-white p-4 modern:rounded-2xl modern-cartoon-sky">
              <div className="text-xs text-[#5C5850]">অবতীর্ণের যুগ</div>
              <div className="font-serif-bn mt-1 text-xl font-bold text-[#1C1B18]">
                {comparison.samePeriod ? 'একই যুগ' : 'ভিন্ন যুগ'}
              </div>
              <div className="mt-1 text-xs text-[#5C5850]">
                {leftSurah.period} বনাম {rightSurah.period}
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0D5] bg-white p-4 modern:rounded-2xl modern-parchment-scroll">
              <div className="text-xs text-[#5C5850]">সরাসরি সংযোগ</div>
              <div className="font-serif-bn mt-1 text-xl font-bold text-[#14533C]">
                {comparison.directlyConnected ? 'যুক্ত সূরা' : 'থিমগত সম্পর্ক'}
              </div>
              <div className="mt-1 text-xs text-[#5C5850]">
                অভিন্ন ক্লাস্টার: {toBanglaDigits(comparison.sharedClusterTitles.length)}টি
              </div>
            </div>
          </div>

          {/* Shared Themes Ribbon */}
          {comparison.sharedClusterTitles.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#E5E0D5] bg-[#14533C]/5 px-4 py-3 text-xs dark:bg-emerald-400/10">
              <Sparkles className="h-4 w-4 text-[#14533C]" aria-hidden="true" />
              <span className="font-semibold text-[#14533C]">অভিন্ন বিষয়বস্তু:</span>
              {comparison.sharedClusterTitles.map((title, i) => (
                <button
                  key={comparison.sharedClusterIds[i]}
                  type="button"
                  onClick={() => {
                    setSelectedClusterId(comparison.sharedClusterIds[i]);
                    setActiveTab('themes');
                  }}
                  className="rounded-md bg-white px-2.5 py-1 font-medium text-[#14533C] border border-[#14533C]/20 hover:border-[#14533C] dark:border-emerald-400/30"
                >
                  {title}
                </button>
              ))}
            </div>
          )}

          {/* Side-by-Side Header Cards */}
          <div className="grid gap-4 md:grid-cols-2">
            {[leftSurah, rightSurah].map((s, idx) => (
              <div
                key={`${idx}-${s.number}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E0D5] bg-white p-5 modern:rounded-2xl modern-wood-board"
              >
                <div>
                  <div className="text-xs font-medium text-[#5C5850]">
                    সূরা নং {s.banglaNumber} · {s.period} · {s.ayahCountBangla} আয়াত · নাযিল ক্রম{' '}
                    {toBanglaDigits(s.revelationOrder)}
                  </div>
                  <div className="mt-1 flex flex-wrap items-baseline gap-3">
                    <h2 className="font-serif-bn text-2xl font-bold text-[#14533C]">
                      {s.nameBangla}
                    </h2>
                    <span className="font-arabic text-xl text-[#9A5B13]">
                      {s.nameArabic}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenSurah(s.number)}
                  className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#14533C] px-3 text-xs font-semibold text-white hover:bg-[#0F402E] modern-push-green modern:rounded-xl"
                >
                  <span>বিস্তারিত পড়ুন</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          {/* Aligned Comparison Rows */}
          <div className="space-y-4">
            {[
              {
                label: 'অবতীর্ণের সময় ও প্রেক্ষাপট',
                render: (s: SurahEntry) => (
                  <p className="text-sm leading-relaxed text-[#1C1B18]">
                    {s.revelationStage}। {s.revelationOrderText}
                  </p>
                ),
              },
              {
                label: 'নামের রহস্য',
                render: (s: SurahEntry) => (
                  <p className="text-sm leading-relaxed text-[#1C1B18]">{s.nameOrigin}</p>
                ),
              },
              {
                label: 'সেন্ট্রাল থিম',
                render: (s: SurahEntry) => (
                  <p className="font-serif-bn text-base font-semibold leading-relaxed text-[#14533C]">
                    {s.centralTheme ?? 'উল্লেখ নেই'}
                  </p>
                ),
              },
              {
                label: 'মেজর থিমসমূহ',
                render: (s: SurahEntry) => (
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#1C1B18]">
                    {s.majorThemes.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                ),
              },
              {
                label: 'শুরু ও শেষের সম্পর্ক',
                render: (s: SurahEntry) => (
                  <p className="text-sm leading-relaxed text-[#1C1B18]">
                    {s.startEndConnection}
                  </p>
                ),
              },
              {
                label: 'অন্য সূরার সঙ্গে সম্পর্ক',
                render: (s: SurahEntry) => (
                  <div className="space-y-1.5 text-sm leading-relaxed text-[#1C1B18]">
                    <div className="font-semibold text-[#9A5B13]">
                      {s.otherSurahConnection.connectedSurahName}
                    </div>
                    <p>{s.otherSurahConnection.text}</p>
                  </div>
                ),
              },
              {
                label: 'কজ অ্যান্ড ইফেক্ট (কার্যকারণ)',
                render: (s: SurahEntry) =>
                  s.causeAndEffect ? (
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-semibold text-[#14533C]">কারণ: </span>
                        <span className="text-[#1C1B18]">{s.causeAndEffect.cause}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#9A5B13]">প্রভাব: </span>
                        <span className="text-[#1C1B18]">{s.causeAndEffect.effect}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-[#5C5850]">এই সূরায় পৃথক কার্যকারণ বক্স নেই।</p>
                  ),
              },
              {
                label: 'প্রথম তাদাব্বুর',
                render: (s: SurahEntry) => (
                  <div className="space-y-1.5 text-sm leading-relaxed text-[#1C1B18]">
                    <p>{s.reflections[0]?.text}</p>
                    {s.reflections[0]?.source && (
                      <p className="text-xs text-[#5C5850]">
                        সূত্র: {s.reflections[0].source}
                      </p>
                    )}
                  </div>
                ),
              },
            ].map((row) => (
              <section
                key={row.label}
                className="overflow-hidden rounded-xl border border-[#E5E0D5] bg-white modern:rounded-2xl modern-parchment-scroll"
              >
                <div className="border-b border-[#E5E0D5] bg-[#FBF9F4] px-4 py-2.5 text-xs font-bold tracking-wide text-[#14533C]">
                  {row.label}
                </div>
                <div className="grid divide-y divide-[#E5E0D5] md:grid-cols-2 md:divide-x md:divide-y-0">
                  <div className="p-4 sm:p-5">{row.render(leftSurah)}</div>
                  <div className="p-4 sm:p-5">{row.render(rightSurah)}</div>
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: THEMATIC CLUSTERS & INTERCONNECTION MAP */}
      {activeTab === 'themes' && (
        <div className="mt-6 space-y-8">
          {/* Cluster Cards Grid */}
          <section aria-label="বিষয়ভিত্তিক থিম ক্লাস্টার">
            <h2 className="font-serif-bn mb-3 text-lg font-bold text-[#1C1B18]">
              বিষয়ভিত্তিক থিম ক্লাস্টার নির্বাচন করুন
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {clusters.map((item) => {
                const isSelected = item.cluster.id === activeCluster.cluster.id;
                return (
                  <button
                    key={item.cluster.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedClusterId(item.cluster.id);
                      setClusterSearch('');
                    }}
                    className={`rounded-xl border p-3.5 text-left transition-all modern:rounded-2xl ${
                      isSelected
                        ? 'border-[#14533C] bg-[#14533C] text-white shadow-sm dark:border-emerald-400'
                        : 'border-[#E5E0D5] bg-white text-[#1C1B18] hover:border-[#14533C]/50 hover:bg-[#FBF9F4]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm font-bold ${
                          isSelected ? 'text-white' : 'text-[#14533C]'
                        }`}
                      >
                        {item.cluster.shortTitle}
                      </span>
                      <span
                        className={`tabular-nums-bn rounded px-1.5 py-0.5 text-[11px] font-bold ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : accentBadge(item.cluster.accent)
                        }`}
                      >
                        {toBanglaDigits(item.surahs.length)}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 line-clamp-2 text-[11px] leading-relaxed ${
                        isSelected ? 'text-white/85' : 'text-[#5C5850]'
                      }`}
                    >
                      {item.cluster.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Active Cluster Detail + Visual Connection SVG Graph */}
          <section className="rounded-xl border border-[#E5E0D5] bg-white p-5 sm:p-6 modern:rounded-[26px] modern-wood-board">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E0D5] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif-bn text-xl font-bold text-[#14533C]">
                    {activeCluster.cluster.title}
                  </h3>
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs font-semibold ${accentBadge(
                      activeCluster.cluster.accent
                    )}`}
                  >
                    {toBanglaDigits(activeCluster.surahs.length)}টি সূরা
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#5C5850]">
                  {activeCluster.cluster.description} (মাক্কি:{' '}
                  {toBanglaDigits(activeCluster.makkiCount)}, মাদানি:{' '}
                  {toBanglaDigits(activeCluster.madaniCount)})
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#736E64]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={clusterSearch}
                  onChange={(e) => setClusterSearch(e.target.value)}
                  placeholder="ক্লাস্টারের ভেতর খুঁজুন..."
                  className="h-9 w-full rounded-lg border border-[#D9D3C7] bg-[#FBF9F4] pl-9 pr-3 text-xs focus:border-[#14533C] focus:outline-none"
                />
              </div>
            </div>

            {/* Interactive SVG Theme Constellation Map */}
            <div className="mt-5 overflow-x-auto rounded-xl border border-[#E5E0D5] bg-[#FBF9F4] p-3">
              <div className="mb-2 flex items-center justify-between px-2 text-xs text-[#5C5850]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#14533C]">
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  থিম ম্যাপের শীর্ষ {toBanglaDigits(graphNodes.nodes.length)}টি সূরা ও আন্তঃসংযোগ
                </span>
                <span>যেকোনো বৃত্তে ক্লিক করে সূরাটি খুলুন</span>
              </div>
              <svg
                viewBox="0 0 640 310"
                className="mx-auto block h-auto w-full max-w-[700px]"
                role="img"
                aria-label={`${activeCluster.cluster.title} আন্তঃসম্পর্ক ম্যাপ`}
              >
                {/* Radial spokes from center hub */}
                {graphNodes.nodes.map((node) => {
                  const pos = graphNodes.positions.get(node.number);
                  if (!pos) return null;
                  return (
                    <line
                      key={`spoke-${node.number}`}
                      x1={320}
                      y1={155}
                      x2={pos.x}
                      y2={pos.y}
                      stroke="currentColor"
                      strokeOpacity={0.14}
                      strokeDasharray="4 4"
                      className="text-[#14533C]"
                    />
                  );
                })}

                {/* Real direct Surah-to-Surah connection lines */}
                {graphNodes.edges.map((edge, idx) => {
                  const a = graphNodes.positions.get(edge.from);
                  const b = graphNodes.positions.get(edge.to);
                  if (!a || !b) return null;
                  return (
                    <line
                      key={`edge-${idx}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke="#9A5B13"
                      strokeWidth={2}
                      strokeOpacity={0.75}
                    />
                  );
                })}

                {/* Center Theme Hub */}
                <circle
                  cx={320}
                  cy={155}
                  r={44}
                  className="fill-[#14533C] dark:fill-[#196b4d]"
                />
                <text
                  x={320}
                  y={152}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="13"
                  fontWeight="700"
                >
                  {activeCluster.cluster.shortTitle}
                </text>
                <text
                  x={320}
                  y={170}
                  textAnchor="middle"
                  fill="#D1FAE5"
                  fontSize="10"
                >
                  {toBanglaDigits(activeCluster.surahs.length)} সূরা
                </text>

                {/* Clickable Surah Nodes */}
                {graphNodes.nodes.map((node) => {
                  const pos = graphNodes.positions.get(node.number);
                  if (!pos) return null;
                  const isMadani = node.period === 'মাদানি';
                  return (
                    <g
                      key={`node-${node.number}`}
                      onClick={() => onOpenSurah(node.number)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onOpenSurah(node.number);
                        }
                      }}
                    >
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={26}
                        className={
                          isMadani
                            ? 'fill-[#FFFBEB] stroke-[#9A5B13] dark:fill-[#2b2316] dark:stroke-amber-400'
                            : 'fill-white stroke-[#14533C] dark:fill-[#1a2720] dark:stroke-emerald-400'
                        }
                        strokeWidth={2}
                      />
                      <text
                        x={pos.x}
                        y={pos.y - 3}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        className="fill-[#14533C] dark:fill-emerald-200"
                      >
                        {node.banglaNumber}
                      </text>
                      <text
                        x={pos.x}
                        y={pos.y + 10}
                        textAnchor="middle"
                        fontSize="8.5"
                        className="fill-[#1C1B18] dark:fill-[#eeece3]"
                      >
                        {node.shortName.slice(0, 8)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Matched Surahs Grid */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredClusterSurahs.map((s) => (
                <article
                  key={s.number}
                  className="flex flex-col justify-between rounded-xl border border-[#E5E0D5] bg-[#FBF9F4] p-4 transition-all hover:border-[#14533C]/50"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="tabular-nums-bn text-xs font-semibold text-[#9A5B13]">
                          সূরা {s.banglaNumber} · {s.period} · {s.ayahCountBangla} আয়াত
                        </span>
                        <h4 className="font-serif-bn text-base font-bold text-[#14533C]">
                          {s.nameBangla}
                        </h4>
                      </div>
                      <span className="font-arabic text-base text-[#5C5850]">
                        {s.nameArabic}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5C5850]">
                      {s.centralTheme ?? s.majorThemes[0]}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-2 border-t border-[#E5E0D5] pt-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenSurah(s.number)}
                      className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-md bg-[#14533C] px-2.5 text-xs font-medium text-white hover:bg-[#0F402E]"
                    >
                      <span>পড়ুন</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    {s.otherSurahConnection.connectedSurahNumber && (
                      <button
                        type="button"
                        onClick={() =>
                          handleOpenCompare(
                            s.number,
                            s.otherSurahConnection.connectedSurahNumber!
                          )
                        }
                        className="inline-flex h-8 items-center justify-center gap-1 rounded-md border border-[#D9D3C7] bg-white px-2.5 text-xs font-medium text-[#1C1B18] hover:border-[#14533C] hover:text-[#14533C]"
                      >
                        <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
                        <span>তুলনা</span>
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Direct Connection Chains Across Quran */}
          <section className="rounded-xl border border-[#E5E0D5] bg-white p-5 sm:p-6 modern:rounded-[26px] modern-parchment-scroll">
            <div className="flex items-center gap-2 border-b border-[#E5E0D5] pb-3">
              <GitBranch className="h-5 w-5 text-[#9A5B13]" aria-hidden="true" />
              <div>
                <h3 className="font-serif-bn text-lg font-bold text-[#1C1B18]">
                  ধারাবাহিক আন্তঃসূরা সংযোগ শৃঙ্খল
                </h3>
                <p className="text-xs text-[#5C5850]">
                  বইয়ের “অন্য সূরার সঙ্গে সম্পর্ক” তথ্যের ভিত্তিতে তৈরি সরাসরি সংযোগের চেইনসমূহ
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-4">
              {(chains.length === 1 && chains[0].surahs.length > 20
                ? [
                    { id: 'opening', label: 'সূচনা ও মৌলিক কাঠামো (১–৭)', range: [1, 7] as const },
                    { id: 'ta-sin', label: 'নবিদের দাওয়াত ও ইতিহাস (২৬–৩২)', range: [26, 32] as const },
                    { id: 'ha-mim', label: 'হা-মীম সিরিজ (৪০–৪৬)', range: [40, 46] as const },
                    { id: 'madani-group', label: 'সমাজ ও রাষ্ট্রব্যবস্থা (৫৭–৬৬)', range: [57, 66] as const },
                    { id: 'closing', label: 'সতর্কতা ও সমাপ্তি সিরিজ (১০৫–১১৪)', range: [105, 114] as const },
                  ].map((g) => ({
                    id: g.id,
                    label: g.label,
                    surahs: chains[0].surahs.filter(
                      (s) => s.number >= g.range[0] && s.number <= g.range[1]
                    ),
                  }))
                : chains.map((c) => ({
                    id: c.id,
                    label: `সূরা ${c.surahs[0]?.banglaNumber}–${c.surahs[c.surahs.length - 1]?.banglaNumber}`,
                    surahs: c.surahs.slice(0, 12),
                  }))
              ).map((group) => (
                <div
                  key={group.id}
                  className="overflow-x-auto rounded-lg border border-[#E5E0D5] bg-[#FBF9F4] p-3"
                >
                  <div className="mb-2 text-xs font-bold text-[#14533C]">
                    {group.label}
                  </div>
                  <div className="flex items-center gap-2">
                    {group.surahs.map((s, idx) => (
                      <div key={s.number} className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenSurah(s.number)}
                          className="rounded-lg border border-[#D9D3C7] bg-white px-2.5 py-1.5 text-left transition-all hover:border-[#14533C]"
                        >
                          <div className="text-[10px] font-semibold text-[#9A5B13]">
                            {s.banglaNumber}
                          </div>
                          <div className="whitespace-nowrap text-xs font-bold text-[#14533C]">
                            {s.shortName}
                          </div>
                        </button>
                        {idx < group.surahs.length - 1 && (
                          <span className="text-xs text-[#9A5B13]" aria-hidden="true">
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
