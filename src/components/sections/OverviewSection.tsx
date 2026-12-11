import type { SurahEntry } from '../../types/surah';
import { toBanglaDigits } from '../../utils/studyHelpers';
import { LeafSprig, WoodCornerPins } from '../NatureAccents';

interface OverviewSectionProps {
  surah: SurahEntry;
}

export function OverviewSection({ surah }: OverviewSectionProps) {
  return (
    <section
      aria-labelledby="section-overview-heading"
      className="space-y-8"
    >
      <div className="flex items-center justify-between border-b border-[#E5E0D5] pb-3 modern:border-b-2 modern:border-[#6D4523]/25">
        <h2
          id="section-overview-heading"
          className="font-serif-bn text-xl font-bold text-[#14533C] sm:text-2xl modern:text-[#4A2B13]"
        >
          ০১. পরিচিতি ও মূল কাঠামো
        </h2>
        <LeafSprig className="h-8 w-10 shrink-0" />
      </div>

      {/* Tartib bin-Nuzul & Tartib fil-Mushaf */}
      <div className="grid gap-5 md:grid-cols-2">
        <article className="relative rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 sm:p-6 modern:rounded-[24px] modern-cartoon-card modern-bouncy-card">
          <h3 className="font-serif-bn text-base font-bold text-[#1C1B18] modern:text-[#235F2D]">
            তারতীব বিন-নুযুল
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.8] text-[#3B3832] modern:text-[#2D2419]">
            {surah.revelationOrderText}
          </p>
        </article>

        <article className="relative rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 sm:p-6 modern:rounded-[24px] modern-parchment-scroll modern-bouncy-card">
          <h3 className="font-serif-bn text-base font-bold text-[#9A5B13] modern:text-[#6B3C0E]">
            তারতীব ফিল-মুসহাফ
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.8] text-[#3B3832] modern:text-[#2D2419]">
            {surah.mushafOrderText}
          </p>
        </article>
      </div>

      {/* Ek Nojore Hub Diagram */}
      <div aria-label="এক নজরে সূরার সারসংক্ষেপ" className="py-2">
        <div className="relative grid items-center gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-0">
          {/* Left Nodes */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-1 md:gap-4">
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-4 transition-all duration-200 modern:rounded-[22px] modern-wood-board modern-bouncy-card">
              <div className="text-xs font-medium text-[#5C5850] modern:font-semibold modern:text-[#6D4523]">
                অবতীর্ণের প্রেক্ষাপট
              </div>
              <div className="mt-1 text-sm font-semibold text-[#1C1B18] modern:text-[#2A1708]">
                {surah.revelationStage}
              </div>
            </div>
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-4 transition-all duration-200 modern:rounded-[22px] modern-cartoon-card modern-bouncy-card">
              <div className="text-xs font-medium text-[#5C5850] modern:font-semibold modern:text-[#235F2D]">
                আয়াত সংখ্যা
              </div>
              <div className="tabular-nums-bn mt-1 text-sm font-semibold text-[#1C1B18] modern:text-[#1F3A22]">
                আয়াত: {surah.ayahCountBangla}
              </div>
            </div>
          </div>

          {/* Center Crest with desktop spoke connectors */}
          <div className="flex items-center justify-center py-1 md:px-0">
            <svg
              aria-hidden="true"
              viewBox="0 0 64 120"
              className="hidden h-28 w-12 shrink-0 text-[#D4CEC1] md:block modern:text-[#6D4523]/55"
              fill="none"
            >
              <path
                d="M0 24 C28 24, 34 60, 64 60"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <path
                d="M0 96 C28 96, 34 60, 64 60"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <circle cx="3" cy="24" r="3.5" fill="#276E32" />
              <circle cx="3" cy="96" r="3.5" fill="#276E32" />
            </svg>

            <div className="relative flex h-36 w-36 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#14533C]/30 bg-white p-4 text-center shadow-xs transition-transform duration-300 modern-wood-plaque modern-bouncy-card modern:text-[#FFF8E7] modern:ring-4 modern:ring-[#E7B56C]/50">
              <LeafSprig className="absolute -right-2 -top-2 h-8 w-10 rotate-12" />
              <span className="text-xs font-medium text-[#5C5850] modern:text-[#F6DFB6]">
                এক নজরে
              </span>
              <span className="font-serif-bn mt-1 text-xl font-bold text-[#9A5B13] modern:text-[#FDE68A]">
                {surah.shortName}
              </span>
              <span className="mt-1 text-xs font-medium text-[#14533C] modern:text-[#FFFDF5]">
                ক্রম {toBanglaDigits(surah.revelationOrder)}
              </span>
            </div>

            <svg
              aria-hidden="true"
              viewBox="0 0 64 120"
              className="hidden h-28 w-12 shrink-0 text-[#D4CEC1] md:block modern:text-[#8C5319]/60"
              fill="none"
            >
              <path
                d="M64 24 C36 24, 30 60, 0 60"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <path
                d="M64 96 C36 96, 30 60, 0 60"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <circle cx="61" cy="24" r="3.5" fill="#B45309" />
              <circle cx="61" cy="96" r="3.5" fill="#B45309" />
            </svg>
          </div>

          {/* Right Nodes */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-1 md:gap-4">
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-4 transition-all duration-200 modern:rounded-[22px] modern-cartoon-amber modern-bouncy-card">
              <div className="text-xs font-medium text-[#5C5850] modern:font-semibold modern:text-[#78350F]">
                মুসহাফ অবস্থান
              </div>
              <div className="tabular-nums-bn mt-1 text-sm font-semibold text-[#1C1B18] modern:text-[#3A220F]">
                সূরা নং: {surah.banglaNumber}
              </div>
            </div>
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-4 transition-all duration-200 modern:rounded-[22px] modern-parchment-scroll modern-bouncy-card">
              <div className="text-xs font-medium text-[#5C5850] modern:font-semibold modern:text-[#6D4523]">
                শ্রেণিবিভাগ
              </div>
              <div className="mt-1 text-sm font-semibold text-[#1C1B18] modern:text-[#3A220F]">
                {surah.period}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Namer Rohossho */}
      <article className="relative rounded-xl border border-[#14533C]/20 bg-white p-5 transition-all duration-200 sm:p-6 modern:rounded-[26px] modern-wood-board modern-bouncy-card">
        <WoodCornerPins />
        <h3 className="font-serif-bn text-base font-bold text-[#14533C] modern:pl-3 modern:text-[#4A2B13]">
          নামের রহস্য
        </h3>
        <p className="mt-2.5 max-w-3xl text-[15px] leading-[1.85] text-[#292622] modern:px-3 modern:text-[#2D2419]">
          {surah.nameOrigin}
        </p>
      </article>

      {/* Major Themes */}
      <div>
        <h3 className="font-serif-bn mb-4 text-base font-bold text-[#1C1B18] modern:text-[#4A2B13]">
          মেজর থিম
        </h3>
        <div
          className={`grid gap-4 ${
            surah.majorThemes.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
          }`}
        >
          {surah.majorThemes.map((theme, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 modern:rounded-[24px] modern-cartoon-card modern-bouncy-card"
            >
              <div className="tabular-nums-bn font-serif-bn inline-flex h-8 w-8 items-center justify-center rounded-lg text-lg font-bold text-[#9A5B13] modern:border-2 modern:border-[#17451F] modern:bg-gradient-to-b modern:from-[#3B8D46] modern:to-[#276E32] modern:text-sm modern:text-white modern:shadow-[0_2px_0_#17451F]">
                ০{toBanglaDigits(idx + 1)}
              </div>
              <p className="mt-2.5 text-[15px] leading-[1.7] font-medium text-[#1C1B18] modern:text-[#1F3A22]">
                {theme}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
