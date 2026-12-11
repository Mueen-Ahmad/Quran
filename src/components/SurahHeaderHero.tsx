import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
} from 'lucide-react';
import type { SurahEntry } from '../types/surah';
import { toBanglaDigits } from '../utils/studyHelpers';
import { LeafSprig, WoodCornerPins } from './NatureAccents';

interface SurahHeaderHeroProps {
  surah: SurahEntry;
  isStudied: boolean;
  isBookmarked: boolean;
  prevSurah: SurahEntry | null;
  nextSurah: SurahEntry | null;
  onToggleStudied: (surahNumber: number) => void;
  onToggleBookmark: (surahNumber: number) => void;
  onSelectSurah: (surahNumber: number) => void;
}

export function SurahHeaderHero({
  surah,
  isStudied,
  isBookmarked,
  prevSurah,
  nextSurah,
  onToggleStudied,
  onToggleBookmark,
  onSelectSurah,
}: SurahHeaderHeroProps) {
  return (
    <section
      aria-labelledby="surah-main-heading"
      className="relative overflow-hidden border-b border-[#E5E0D5] bg-white px-5 py-6 transition-all duration-300 sm:px-8 sm:py-8 modern:mx-4 modern:mt-5 modern:rounded-[28px] modern-wood-plaque modern:px-8 modern:py-7 modern:text-[#FFF8E7] sm:modern:mx-8 sm:modern:px-10 sm:modern:py-8"
    >
      {/* Wood-grain pattern, corner pins & leafy storybook sprig in Modern View */}
      <div
        aria-hidden="true"
        className="modern-hero-pattern pointer-events-none absolute inset-0 hidden opacity-85 modern:block"
      />
      <WoodCornerPins />
      <LeafSprig className="absolute -right-1 -top-1 h-12 w-14 rotate-12 opacity-90" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Top line: Clean unboxed metadata + quick prev/next controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="tabular-nums-bn flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C5850] sm:text-sm modern:text-[#F6DFB6]">
            <span>সূরা নং {surah.banglaNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{surah.period}</span>
            <span aria-hidden="true">·</span>
            <span>আয়াত {surah.ayahCountBangla}</span>
            <span aria-hidden="true">·</span>
            <span>নাযিল ক্রম {toBanglaDigits(surah.revelationOrder)}</span>
            <span aria-hidden="true">·</span>
            <span>পৃষ্ঠা {toBanglaDigits(surah.bookPageStart)}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              disabled={!prevSurah}
              onClick={() => prevSurah && onSelectSurah(prevSurah.number)}
              aria-label={
                prevSurah ? `পূর্ববর্তী সূরা: ${prevSurah.nameBangla}` : 'পূর্ববর্তী সূরা নেই'
              }
              className="group inline-flex h-9 items-center gap-1 rounded-lg border border-[#E5E0D5] bg-[#FBF9F4] px-3 text-xs font-medium text-[#1C1B18] whitespace-nowrap transition-all duration-200 hover:border-[#14533C]/40 hover:text-[#14533C] disabled:cursor-not-allowed disabled:opacity-40 modern-push-wood modern:rounded-xl"
            >
              <ChevronLeft
                className="h-4 w-4 transition-transform duration-200 modern:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>আগের সূরা</span>
            </button>
            <button
              type="button"
              disabled={!nextSurah}
              onClick={() => nextSurah && onSelectSurah(nextSurah.number)}
              aria-label={
                nextSurah ? `পরবর্তী সূরা: ${nextSurah.nameBangla}` : 'পরবর্তী সূরা নেই'
              }
              className="group inline-flex h-9 items-center gap-1 rounded-lg border border-[#E5E0D5] bg-[#FBF9F4] px-3 text-xs font-medium text-[#1C1B18] whitespace-nowrap transition-all duration-200 hover:border-[#14533C]/40 hover:text-[#14533C] disabled:cursor-not-allowed disabled:opacity-40 modern-push-wood modern:rounded-xl"
            >
              <span>পরের সূরা</span>
              <ChevronRight
                className="h-4 w-4 transition-transform duration-200 modern:group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Ornamental Title Cartouche */}
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <div>
              <h1
                id="surah-main-heading"
                className="font-serif-bn text-3xl font-bold tracking-tight text-[#14533C] sm:text-4xl modern:text-[#FFFDF5]"
                style={{ textWrap: 'balance' }}
              >
                {surah.nameBangla}
              </h1>
              <p className="mt-1 text-sm text-[#5C5850] modern:text-[#E9D1A7]">
                {surah.revelationStage}
              </p>
            </div>

            <div
              className="hidden h-10 w-px bg-[#E5E0D5] sm:block modern:w-0.5 modern:bg-[#FDE68A]/30"
              aria-hidden="true"
            />

            <div className="group flex items-center gap-3">
              {/* Subtle geometric Islamic star motif SVG */}
              <svg
                className="h-6 w-6 shrink-0 text-[#9A5B13]/70 transition-transform duration-300 modern:text-[#FCD34D] modern:group-hover:rotate-45 modern:group-hover:scale-110"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <circle cx="12" cy="12" r="2.2" fill="currentColor" />
              </svg>
              <span
                className="font-arabic text-3xl leading-relaxed text-[#1C1B18] sm:text-4xl modern:text-[#FDE68A] modern:drop-shadow-[0_2px_0_rgba(38,20,7,0.85)]"
                lang="ar"
              >
                {surah.nameArabic}
              </span>
            </div>
          </div>

          {/* Study completion & Bookmark controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleBookmark(surah.number)}
              aria-pressed={isBookmarked}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] modern:rounded-xl ${
                isBookmarked
                  ? 'border-[#9A5B13]/40 bg-[#9A5B13]/10 text-[#854D0E] modern-push-amber modern:font-bold'
                  : 'border-[#E5E0D5] bg-[#FBF9F4] text-[#5C5850] hover:border-[#9A5B13]/40 hover:text-[#1C1B18] modern-push-cream'
              }`}
            >
              <Bookmark
                className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{isBookmarked ? 'সংরক্ষিত' : 'সংরক্ষণ করুন'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleStudied(surah.number)}
              aria-pressed={isStudied}
              className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] modern:rounded-xl ${
                isStudied
                  ? 'bg-[#14533C] text-white hover:bg-[#0F402E] modern-push-amber modern:font-bold'
                  : 'border border-[#14533C] bg-white text-[#14533C] hover:bg-[#14533C]/5 modern-push-green modern:font-semibold'
              }`}
            >
              {isStudied ? (
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Circle className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{isStudied ? 'অধ্যয়ন সম্পন্ন' : 'সম্পন্ন চিহ্ন দিন'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
