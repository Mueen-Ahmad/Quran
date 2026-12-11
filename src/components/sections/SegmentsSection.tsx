import { ArrowRight } from 'lucide-react';
import type { SurahEntry } from '../../types/surah';
import { toBanglaDigits } from '../../utils/studyHelpers';
import { LeafSprig } from '../NatureAccents';

interface SegmentsSectionProps {
  surah: SurahEntry;
}

export function SegmentsSection({ surah }: SegmentsSectionProps) {
  const hasAny =
    (surah.segments && surah.segments.length > 0) ||
    (surah.fazilat && surah.fazilat.length > 0) ||
    Boolean(surah.causeAndEffect);

  if (!hasAny) {
    return null;
  }

  return (
    <section
      aria-labelledby="section-segments-heading"
      className="space-y-8"
    >
      <div className="flex items-center justify-between border-b border-[#E5E0D5] pb-3 modern:border-b-2 modern:border-[#6D4523]/25">
        <h2
          id="section-segments-heading"
          className="font-serif-bn text-xl font-bold text-[#14533C] sm:text-2xl modern:text-[#4A2B13]"
        >
          ০৩. সেগমেন্ট, ফজিলত ও কার্যকারণ
        </h2>
        <LeafSprig className="h-8 w-10 shrink-0" />
      </div>

      {/* 3-Column Segments */}
      {surah.segments && surah.segments.length > 0 && (
        <div>
          <h3 className="font-serif-bn mb-4 text-base font-bold text-[#1C1B18] modern:text-[#4A2B13]">
            সেগমেন্ট বিভাজন
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {surah.segments.map((seg, idx) => (
              <article
                key={idx}
                className="rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 modern:rounded-[24px] modern-wood-board modern-bouncy-card"
              >
                <div className="tabular-nums-bn text-xs font-semibold text-[#14533C] modern:text-[#276E32]">
                  অংশ ০{toBanglaDigits(idx + 1)}
                </div>
                <h4 className="font-serif-bn mt-1.5 text-base font-bold text-[#1C1B18] modern:text-[#3A220F]">
                  {seg.title}
                </h4>
                <p className="mt-2.5 text-[15px] leading-[1.8] text-[#3B3832] modern:text-[#2D2419]">
                  {seg.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Fazilat */}
      {surah.fazilat && surah.fazilat.length > 0 && (
        <article className="relative rounded-xl border border-[#14533C]/20 bg-[#F4F8F6] p-5 transition-all duration-200 sm:p-7 modern:rounded-[26px] modern-cartoon-card modern-bouncy-card">
          <LeafSprig className="absolute right-4 top-3 h-9 w-11 opacity-85" />
          <h3 className="font-serif-bn text-lg font-bold text-[#14533C] modern:text-[#235F2D]">
            ফজিলত
          </h3>
          <div className="mt-4 space-y-5">
            {surah.fazilat.map((item, idx) => (
              <div
                key={idx}
                className={
                  idx > 0
                    ? 'border-t border-[#14533C]/15 pt-4 modern:border-[#2D5A36]/20'
                    : undefined
                }
              >
                <p className="max-w-3xl text-[15px] leading-[1.85] text-[#1C1B18] modern:text-[#1F3A22]">
                  {item.text}
                </p>
                {item.source && (
                  <p className="mt-2 text-xs font-medium text-[#5C5850] modern:text-[#2E6235]">
                    সূত্র: {item.source}
                  </p>
                )}
              </div>
            ))}
          </div>
        </article>
      )}

      {/* Cause and Effect */}
      {surah.causeAndEffect && (
        <div className="rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 sm:p-6 modern:border-0 modern:bg-transparent modern:p-0 modern:shadow-none">
          <h3 className="font-serif-bn mb-4 text-base font-bold text-[#1C1B18] modern:text-[#4A2B13]">
            কজ অ্যান্ড ইফেক্ট (কার্যকারণ)
          </h3>
          <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr] md:gap-4">
            <div className="flex items-center rounded-lg border border-[#9A5B13]/25 bg-[#FBF6EC] p-4 transition-all duration-200 modern:rounded-[24px] modern-cartoon-amber modern-bouncy-card modern:p-5">
              <div>
                <div className="text-xs font-semibold text-[#9A5B13] modern:text-[#78350F]">
                  করণীয় / কারণ
                </div>
                <p className="mt-1 text-[15px] leading-[1.7] font-medium text-[#1C1B18] modern:text-[#3A220F]">
                  {surah.causeAndEffect.cause}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center text-[#14533C] modern:text-[#6D4523]">
              <ArrowRight
                className="h-5 w-5 rotate-90 md:rotate-0 modern:h-6 modern:w-6"
                aria-hidden="true"
              />
            </div>

            <div className="flex items-center rounded-lg border border-[#14533C]/25 bg-[#F4F8F6] p-4 transition-all duration-200 modern:rounded-[24px] modern-cartoon-card modern-bouncy-card modern:p-5">
              <div>
                <div className="text-xs font-semibold text-[#14533C] modern:text-[#235F2D]">
                  ফলাফল / প্রভাব
                </div>
                <p className="mt-1 text-[15px] leading-[1.7] font-medium text-[#1C1B18] modern:text-[#1F3A22]">
                  {surah.causeAndEffect.effect}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
