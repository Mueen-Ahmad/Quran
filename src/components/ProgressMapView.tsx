import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Flame } from 'lucide-react';
import type { SurahEntry } from '../types/surah';
import type { StreakSummary } from '../utils/practiceHelpers';
import { calculateStudyProgress, toBanglaDigits } from '../utils/studyHelpers';
import { LeafSprig, WoodCornerPins } from './NatureAccents';

interface ProgressMapViewProps {
  surahs: SurahEntry[];
  studiedNumbers: number[];
  streakSummary?: StreakSummary;
  onOpenStreak?: () => void;
  onToggleStudied: (surahNumber: number) => void;
  onOpenSurah: (surahNumber: number) => void;
}

export function ProgressMapView({
  surahs,
  studiedNumbers,
  streakSummary,
  onOpenStreak,
  onToggleStudied,
  onOpenSurah,
}: ProgressMapViewProps) {
  const [sortBy, setSortBy] = useState<'mushaf' | 'revelation'>('mushaf');

  const summary = useMemo(
    () => calculateStudyProgress(surahs, studiedNumbers),
    [surahs, studiedNumbers]
  );

  const studiedSet = useMemo(() => new Set(studiedNumbers), [studiedNumbers]);

  const sortedSurahs = useMemo(() => {
    const copy = [...surahs];
    if (sortBy === 'revelation') {
      copy.sort((a, b) => a.revelationOrder - b.revelationOrder);
    } else {
      copy.sort((a, b) => a.number - b.number);
    }
    return copy;
  }, [surahs, sortBy]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="border-b border-[#E5E0D5] pb-5 modern:border-b-2 modern:border-[#6D4523]/25">
        <div className="flex items-center gap-2">
          <h1 className="font-serif-bn text-2xl font-bold text-[#14533C] sm:text-3xl modern:text-[#4A2B13]">
            অধ্যয়ন মানচিত্র ও ধারাবাহিকতা
          </h1>
          <LeafSprig className="h-8 w-10 shrink-0" />
        </div>
        <p className="mt-1.5 text-sm text-[#5C5850] modern:text-[#5C442B]">
          সূরা ফাতিহা (১) থেকে সূরা নাস (১১৪) পর্যন্ত ১১৪টি সূরার মুসহাফ ও নাযিল ক্রম তুলনা এবং আপনার অধ্যয়ন অগ্রগতি।
        </p>
      </div>

      {/* Progress KPI Strip */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="relative rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 modern:rounded-[24px] modern-wood-plaque modern-bouncy-card modern:px-7 modern:py-6 modern:text-[#FFF8E7]">
          <WoodCornerPins />
          <div className="text-xs font-medium text-[#5C5850] modern:text-[#F6DFB6]">
            সামগ্রিক অগ্রগতি
          </div>
          <div className="tabular-nums-bn font-serif-bn mt-2 text-2xl font-bold text-[#14533C] modern:text-[#FDE68A]">
            {summary.completedBangla} / {summary.totalBangla} সূরা ({summary.percentageBangla}%)
          </div>
          <div
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#EDE8DD] modern:border modern:border-[#281407] modern:bg-[#2E190A]"
            role="progressbar"
            aria-valuenow={summary.percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="সামগ্রিক অধ্যয়ন অগ্রগতি"
          >
            <div
              className="h-full bg-[#14533C] transition-all duration-300 modern:bg-gradient-to-r modern:from-[#FCD34D] modern:to-[#F59E0B]"
              style={{ width: `${summary.percentage}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 modern:rounded-[24px] modern-cartoon-card modern-bouncy-card">
          <div className="text-xs font-medium text-[#5C5850] modern:font-semibold modern:text-[#235F2D]">
            মাক্কি সূরা
          </div>
          <div className="tabular-nums-bn font-serif-bn mt-2 text-2xl font-bold text-[#1C1B18] modern:text-[#1F3A22]">
            {toBanglaDigits(summary.makkiCompleted)} /{' '}
            {toBanglaDigits(summary.makkiTotal)} সম্পন্ন
          </div>
          <p className="mt-2 text-xs text-[#5C5850] modern:text-[#2E6235]">
            তাওহীদ, আখিরাত ও নৈতিক ভিত্তির সূরাসমূহ
          </p>
        </div>

        <div className="rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 modern:rounded-[24px] modern-cartoon-amber modern-bouncy-card">
          <div className="text-xs font-medium text-[#5C5850] modern:font-semibold modern:text-[#78350F]">
            মাদানি সূরা
          </div>
          <div className="tabular-nums-bn font-serif-bn mt-2 text-2xl font-bold text-[#9A5B13] modern:text-[#6B3C0E]">
            {toBanglaDigits(summary.madaniCompleted)} /{' '}
            {toBanglaDigits(summary.madaniTotal)} সম্পন্ন
          </div>
          <p className="mt-2 text-xs text-[#5C5850] modern:text-[#6B4E31]">
            বাকারা, আলে ইমরান, নিসা, মাইদা, আনফাল, তাওবা, হাজ্জ, নূর, আহযাব, মুহাম্মাদ, ফাতহ, হুজুরাত, আর-রহমান, হাদীদ, মুজাদালা, হাশর, মুমতাহিনা, ছফ, জুমুআ, মুনাফিকুন, তাগাবুন, তালাক, তাহরীম, দাহর, বাইয়িনা, যিলযাল, নাসর, ফালাক ও নাস
          </p>
        </div>
      </div>

      {/* Compact Daily Streak Ribbon */}
      {streakSummary && onOpenStreak && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#9A5B13]/25 bg-[#9A5B13]/8 px-4 py-3 modern:rounded-2xl modern:border-2 modern:border-[#6D4523]/40">
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <Flame className="h-5 w-5 shrink-0 text-[#9A5B13]" aria-hidden="true" />
            <span className="font-semibold text-[#1C1B18]">
              দৈনিক স্ট্রিক:{' '}
              <strong className="tabular-nums-bn text-[#9A5B13]">
                {toBanglaDigits(streakSummary.currentStreak)} দিন
              </strong>
            </span>
            <span className="text-xs text-[#5C5850]">
              (আজ {toBanglaDigits(streakSummary.todayCount)} /{' '}
              {toBanglaDigits(streakSummary.dailyGoal)} · সর্বোচ্চ{' '}
              {toBanglaDigits(streakSummary.bestStreak)} দিন)
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenStreak}
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#9A5B13] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#7D490E]"
          >
            <span>চর্চা ও স্ট্রিক দেখুন</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Sort Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-serif-bn text-lg font-bold text-[#1C1B18] modern:text-[#4A2B13]">
          সকল সূরার তালিকা
        </h2>
        <div
          role="group"
          aria-label="ক্রম নির্বাচন"
          className="inline-flex gap-1.5 rounded-lg bg-[#EDE8DD] p-1 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#E7D4AB]"
        >
          <button
            type="button"
            onClick={() => setSortBy('mushaf')}
            className={`h-8 rounded-md px-3 text-xs font-medium whitespace-nowrap transition-all duration-200 modern:rounded-lg ${
              sortBy === 'mushaf'
                ? 'bg-white text-[#14533C] font-semibold shadow-xs modern-push-green modern:font-bold'
                : 'text-[#5C5850] hover:text-[#1C1B18] modern:text-[#4B311A]'
            }`}
          >
            তারতীব ফিল-মুসহাফ (১–১১৪)
          </button>
          <button
            type="button"
            onClick={() => setSortBy('revelation')}
            className={`h-8 rounded-md px-3 text-xs font-medium whitespace-nowrap transition-all duration-200 modern:rounded-lg ${
              sortBy === 'revelation'
                ? 'bg-white text-[#14533C] font-semibold shadow-xs modern-push-green modern:font-bold'
                : 'text-[#5C5850] hover:text-[#1C1B18] modern:text-[#4B311A]'
            }`}
          >
            তারতীব বিন-নুযুল (নাযিল ক্রম)
          </button>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D5] bg-white modern:rounded-[26px] modern-parchment-scroll">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E5E0D5] bg-[#F1EDE4] text-xs font-bold text-[#1C1B18] modern:border-b-2 modern:border-[#281407] modern:bg-gradient-to-r modern:from-[#5D371B] modern:to-[#452710] modern:text-[#FFF8E7]">
              <th scope="col" className="px-4 py-3">
                মুসহাফ নং
              </th>
              <th scope="col" className="px-4 py-3">
                নাযিল ক্রম
              </th>
              <th scope="col" className="px-4 py-3">
                সূরা
              </th>
              <th scope="col" className="px-4 py-3">
                ধরন ও আয়াত
              </th>
              <th scope="col" className="px-4 py-3">
                অবস্থান
              </th>
              <th scope="col" className="px-4 py-3 text-right">
                কার্যক্রম
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E0D5] text-sm modern:divide-[#8A5E36]/25">
            {sortedSurahs.map((surah) => {
              const done = studiedSet.has(surah.number);
              return (
                <tr
                  key={surah.number}
                  className="transition-colors hover:bg-[#FBF9F4] modern:hover:bg-[#F5E4BE]/55"
                >
                  <td className="tabular-nums-bn px-4 py-3 font-semibold text-[#14533C] modern:text-[#235F2D]">
                    {surah.banglaNumber}
                  </td>
                  <td className="tabular-nums-bn px-4 py-3 text-[#9A5B13] font-medium modern:text-[#78350F]">
                    {toBanglaDigits(surah.revelationOrder)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[#1C1B18] modern:text-[#3A220F]">
                      {surah.nameBangla}
                    </div>
                    <div
                      className="font-arabic text-sm text-[#5C5850] modern:text-[#276E32]"
                      lang="ar"
                    >
                      {surah.nameArabic}
                    </div>
                  </td>
                  <td className="tabular-nums-bn px-4 py-3 text-xs text-[#5C5850] modern:text-[#6B4E31]">
                    {surah.period} · {surah.ayahCountBangla} আয়াত
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => onToggleStudied(surah.number)}
                      aria-pressed={done}
                      className={`inline-flex items-center gap-1.5 text-xs font-medium transition-all ${
                        done
                          ? 'text-[#14533C] modern:font-bold modern:text-[#235F2D]'
                          : 'text-[#5C5850] hover:text-[#1C1B18] modern:text-[#6B4E31]'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Circle className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>{done ? 'সম্পন্ন' : 'বাকি'}</span>
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onOpenSurah(surah.number)}
                      className="group inline-flex h-8 items-center gap-1 rounded-lg border border-[#E5E0D5] bg-[#FBF9F4] px-3 text-xs font-semibold text-[#14533C] transition-all duration-200 hover:border-[#14533C] modern-push-cream modern:rounded-xl"
                    >
                      <span>পড়ুন</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 modern:group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
