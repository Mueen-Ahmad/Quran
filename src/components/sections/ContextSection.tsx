import { ArrowUpRight } from 'lucide-react';
import type { SurahEntry } from '../../types/surah';
import { LeafSprig } from '../NatureAccents';

interface ContextSectionProps {
  surah: SurahEntry;
  onSelectSurah: (surahNumber: number) => void;
}

export function ContextSection({ surah, onSelectSurah }: ContextSectionProps) {
  const { otherSurahConnection } = surah;
  const canJumpToConnected =
    typeof otherSurahConnection.connectedSurahNumber === 'number' &&
    otherSurahConnection.connectedSurahNumber >= 92 &&
    otherSurahConnection.connectedSurahNumber <= 114;

  return (
    <section
      aria-labelledby="section-context-heading"
      className="space-y-8"
    >
      <div className="flex items-center justify-between border-b border-[#E5E0D5] pb-3 modern:border-b-2 modern:border-[#6D4523]/25">
        <h2
          id="section-context-heading"
          className="font-serif-bn text-xl font-bold text-[#14533C] sm:text-2xl modern:text-[#4A2B13]"
        >
          ০২. সম্পর্ক ও শানে নুযুল
        </h2>
        <LeafSprig className="h-8 w-10 shrink-0" />
      </div>

      {/* Start-End & Other Surah Connections */}
      <div className="grid gap-5 md:grid-cols-2">
        <article className="rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 sm:p-6 modern:rounded-[24px] modern-cartoon-card modern-bouncy-card">
          <h3 className="font-serif-bn text-base font-bold text-[#14533C] modern:text-[#235F2D]">
            সূরার শুরু-শেষ সম্পর্ক
          </h3>
          <p className="mt-3 text-[15px] leading-[1.85] text-[#292622] modern:text-[#1F3A22]">
            {surah.startEndConnection}
          </p>
        </article>

        <article className="flex flex-col justify-between rounded-xl border border-[#9A5B13]/25 bg-[#FBF6EC] p-5 transition-all duration-200 sm:p-6 modern:rounded-[24px] modern-cartoon-amber modern-bouncy-card">
          <div>
            <h3 className="font-serif-bn text-base font-bold text-[#9A5B13] modern:text-[#78350F]">
              অন্য সূরার সঙ্গে সম্পর্ক ({otherSurahConnection.connectedSurahName})
            </h3>
            <p className="mt-3 text-[15px] leading-[1.85] text-[#292622] modern:text-[#3A220F]">
              {otherSurahConnection.text}
            </p>
          </div>

          {canJumpToConnected && otherSurahConnection.connectedSurahNumber && (
            <div className="mt-4 border-t border-[#9A5B13]/15 pt-3 modern:border-[#8C5319]/25">
              <button
                type="button"
                onClick={() =>
                  onSelectSurah(otherSurahConnection.connectedSurahNumber!)
                }
                className="group inline-flex h-9 items-center gap-1.5 text-xs font-semibold text-[#9A5B13] transition-all hover:text-[#78350F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B13] modern-push-amber modern:rounded-xl modern:px-3.5"
              >
                <span>{otherSurahConnection.connectedSurahName} দেখুন</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 modern:group-hover:translate-x-0.5 modern:group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          )}
        </article>
      </div>

      {/* Shane Nuzul */}
      <article className="relative rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 sm:p-7 modern:rounded-[26px] modern-parchment-scroll modern-bouncy-card">
        <LeafSprig className="absolute right-4 top-3 h-9 w-11 opacity-85" />
        <h3 className="font-serif-bn text-lg font-bold text-[#14533C] modern:text-[#4A2B13]">
          শানে নুযুল (নাযিলের প্রেক্ষাপট)
        </h3>
        <p className="mt-3 max-w-3xl text-[15px] leading-[1.85] text-[#292622] sm:text-base modern:text-[#2D2419]">
          {surah.shaneNuzul.text}
        </p>
        {surah.shaneNuzul.source && (
          <p className="mt-4 border-t border-[#E5E0D5] pt-3 text-xs text-[#5C5850] modern:border-[#8A5E36]/25 modern:text-[#6B4E31]">
            তথ্যসূত্র: {surah.shaneNuzul.source}
          </p>
        )}
      </article>
    </section>
  );
}
