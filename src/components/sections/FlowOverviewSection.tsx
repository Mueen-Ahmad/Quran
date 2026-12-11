import type { SurahEntry } from '../../types/surah';
import { toBanglaDigits } from '../../utils/studyHelpers';
import { LeafSprig, WoodCornerPins } from '../NatureAccents';

interface FlowOverviewSectionProps {
  surah: SurahEntry;
}

export function FlowOverviewSection({ surah }: FlowOverviewSectionProps) {
  const hasGotipoth = surah.gotipoth && surah.gotipoth.length > 0;
  const hasOverview = surah.overviewRows && surah.overviewRows.length > 0;

  if (!surah.centralTheme && !hasGotipoth && !hasOverview) {
    return null;
  }

  return (
    <section
      aria-labelledby="section-flow-heading"
      className="space-y-8"
    >
      <div className="flex items-center justify-between border-b border-[#E5E0D5] pb-3 modern:border-b-2 modern:border-[#6D4523]/25">
        <h2
          id="section-flow-heading"
          className="font-serif-bn text-xl font-bold text-[#14533C] sm:text-2xl modern:text-[#4A2B13]"
        >
          ০৪. গতিপথ ও আয়াত ওভারভিউ
        </h2>
        <LeafSprig className="h-8 w-10 shrink-0" />
      </div>

      {/* Central Theme Trailhead & Gotipoth Winding Path */}
      {(surah.centralTheme || hasGotipoth) && (
        <div className="grid items-start gap-6 lg:grid-cols-[260px_1fr] modern:block modern:space-y-4">
          {surah.centralTheme && (
            <div className="modern:flex modern:flex-col modern:items-center">
              <div className="relative flex flex-col items-center justify-center rounded-xl border border-[#14533C]/25 bg-[#14533C] p-6 text-center text-white transition-all duration-200 modern:w-full modern:max-w-xl modern:rounded-[26px] modern-wood-plaque modern-bouncy-card modern:px-9 modern:py-7 modern:text-[#FFF8E7]">
                <WoodCornerPins />
                <LeafSprig className="absolute -right-1 -top-1 h-10 w-12 rotate-12" />
                <div className="text-xs font-medium text-white/80 modern:text-[#F6DFB6]">
                  সেন্ট্রাল থিম
                </div>
                <p className="font-serif-bn mt-2 text-lg leading-relaxed font-bold modern:text-xl modern:text-[#FDE68A]">
                  {surah.centralTheme}
                </p>
              </div>

              {/* Short trailhead-to-path connector stem in Modern View */}
              {hasGotipoth && (
                <div
                  aria-hidden="true"
                  className="hidden h-7 w-1 border-l-[3.5px] border-dashed border-[#8A5E36]/80 modern:block"
                />
              )}
            </div>
          )}

          {hasGotipoth && surah.gotipoth && (
            <div className="space-y-4 modern:space-y-5">
              <div className="modern:text-center">
                <h3 className="font-serif-bn text-base font-bold text-[#1C1B18] modern:inline-flex modern:items-center modern:gap-2 modern:rounded-2xl modern:border-2 modern:border-[#6D4523] modern:bg-[#FFF9EB] modern:px-5 modern:py-1.5 modern:text-[#4A2B13] modern:shadow-[0_3px_0_#543318]">
                  সূরার গতিপথ
                </h3>
              </div>

              <div className="relative">
                {/* Continuous winding path spine in Modern View */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-6 left-[21px] top-6 hidden border-l-[3.5px] border-dashed border-[#8A5E36]/75 modern:block modern:md:left-1/2 modern:md:-translate-x-1/2"
                />

                <ol className="space-y-3 modern:space-y-6">
                  {surah.gotipoth.map((step, idx) => {
                    const isEven = idx % 2 === 0;
                    return (
                      <li
                        key={step.step}
                        className={`relative rounded-xl border border-[#E5E0D5] bg-white p-4 transition-all duration-200 sm:p-5 modern:rounded-none modern:border-0 modern:bg-transparent modern:p-0 modern:pl-14 modern:md:flex modern:md:items-center modern:md:pl-0 ${
                          isEven ? 'modern:md:justify-start' : 'modern:md:justify-end'
                        }`}
                      >
                        {/* Classic View inner content lives cleanly inside the Modern View card wrapper */}
                        <div
                          aria-hidden="true"
                          className={`hidden modern:flex absolute left-0 top-5 z-10 h-11 w-11 items-center justify-center rounded-full border-[2.5px] font-serif-bn text-base font-bold modern:md:left-1/2 modern:md:top-1/2 modern:md:h-12 modern:md:w-12 modern:md:-translate-x-1/2 modern:md:-translate-y-1/2 ${
                            isEven
                              ? 'border-[#17451F] bg-gradient-to-b from-[#499C54] to-[#276E32] text-white shadow-[0_4px_0_#17451F]'
                              : 'border-[#78350F] bg-gradient-to-b from-[#FCD34D] to-[#F59E0B] text-[#361904] shadow-[0_4px_0_#78350F]'
                          }`}
                        >
                          {toBanglaDigits(step.step)}
                        </div>

                        {/* Horizontal dashed branch connector on desktop in Modern View */}
                        <div
                          aria-hidden="true"
                          className={`hidden modern:md:block absolute top-1/2 w-12 -translate-y-1/2 border-t-[3px] border-dashed border-[#8A5E36]/75 ${
                            isEven ? 'right-1/2 mr-6' : 'left-1/2 ml-6'
                          }`}
                        />

                        <div
                          className={`modern:relative modern:w-full modern:md:w-[calc(50%-3.25rem)] modern:rounded-[24px] modern:p-5 modern:pt-6 modern-bouncy-card ${
                            isEven
                              ? 'modern-cartoon-card'
                              : 'modern-parchment-scroll'
                          }`}
                        >
                          <LeafSprig
                            className={`absolute -top-2.5 h-7 w-9 opacity-85 ${
                              isEven ? 'right-4' : 'left-4 -scale-x-100'
                            }`}
                          />
                          <div className="flex items-baseline gap-2.5">
                            <span className="tabular-nums-bn font-serif-bn text-sm font-bold text-[#9A5B13] modern:hidden">
                              {toBanglaDigits(step.step)}.
                            </span>
                            <h4 className="font-serif-bn text-base font-bold text-[#1C1B18] modern:text-lg modern:text-[#3A220F]">
                              {step.title}
                            </h4>
                          </div>
                          <p className="mt-1.5 text-[15px] leading-[1.8] text-[#3B3832] modern:text-[#2D2419]">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Ayah Overview Table */}
      {hasOverview && surah.overviewRows && (
        <div>
          <h3 className="font-serif-bn mb-3 text-base font-bold text-[#1C1B18] modern:text-[#4A2B13]">
            আয়াতভিত্তিক ওভারভিউ
          </h3>
          <div className="overflow-hidden rounded-xl border border-[#E5E0D5] bg-white modern:rounded-[24px] modern-parchment-scroll">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5E0D5] bg-[#F1EDE4] modern:border-b-2 modern:border-[#281407] modern:bg-gradient-to-r modern:from-[#5D371B] modern:to-[#452710]">
                  <th
                    scope="col"
                    className="w-28 px-4 py-3 text-xs font-bold text-[#14533C] sm:w-32 sm:px-5 sm:text-sm modern:text-[#FDE68A]"
                  >
                    আয়াত
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-xs font-bold text-[#1C1B18] sm:px-5 sm:text-sm modern:text-[#FFF8E7]"
                  >
                    মূল বক্তব্য (ওভারভিউ)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D5] modern:divide-[#8A5E36]/25">
                {surah.overviewRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="align-top transition-colors modern:hover:bg-[#F5E4BE]/55"
                  >
                    <td className="tabular-nums-bn px-4 py-3.5 font-semibold text-[#14533C] sm:px-5 modern:font-bold modern:text-[#235F2D]">
                      {row.ayahRange}
                    </td>
                    <td className="px-4 py-3.5 text-[15px] leading-[1.75] text-[#292622] sm:px-5 modern:text-[#2D2419]">
                      {row.summary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
