import { Check } from 'lucide-react';
import type { SurahEntry } from '../../types/surah';
import { LeafSprig } from '../NatureAccents';

interface ReflectionSectionProps {
  surah: SurahEntry;
  personalNote: string;
  onUpdatePersonalNote: (surahNumber: number, note: string) => void;
}

export function ReflectionSection({
  surah,
  personalNote,
  onUpdatePersonalNote,
}: ReflectionSectionProps) {
  return (
    <section
      aria-labelledby="section-reflection-heading"
      className="space-y-8"
    >
      <div className="flex items-center justify-between border-b border-[#E5E0D5] pb-3 modern:border-b-2 modern:border-[#6D4523]/25">
        <h2
          id="section-reflection-heading"
          className="font-serif-bn text-xl font-bold text-[#14533C] sm:text-2xl modern:text-[#4A2B13]"
        >
          ০৫. কেইস-স্টাডি ও তাদাব্বুর
        </h2>
        <LeafSprig className="h-8 w-10 shrink-0" />
      </div>

      {/* Case Study */}
      <article className="rounded-xl border border-[#1E3A5F]/20 bg-[#F4F7FA] p-5 transition-all duration-200 sm:p-7 modern:rounded-[26px] modern-cartoon-sky modern-bouncy-card">
        <h3 className="font-serif-bn text-lg font-bold text-[#1E3A5F] modern:text-[#1E385C]">
          কেইস-স্টাডি
        </h3>
        <p className="mt-3 max-w-3xl text-[15px] leading-[1.85] text-[#1C1B18] sm:text-base modern:text-[#1D2D44]">
          {surah.caseStudy.text}
        </p>
        {surah.caseStudy.source && (
          <p className="mt-4 border-t border-[#1E3A5F]/15 pt-3 text-xs text-[#4A5568] modern:border-[#2E507D]/20 modern:text-[#335078]">
            তথ্যসূত্র: {surah.caseStudy.source}
          </p>
        )}
      </article>

      {/* Reflections / Tadabbur */}
      <div className="space-y-4">
        <h3 className="font-serif-bn text-lg font-bold text-[#14533C] modern:text-[#4A2B13]">
          রিফ্লেকশনস / তাদাব্বুর
        </h3>
        <div className="space-y-5">
          {surah.reflections.map((item, idx) => (
            <article
              key={idx}
              className="rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 sm:p-7 modern:rounded-[24px] modern-parchment-scroll modern-bouncy-card"
            >
              <p className="max-w-3xl text-[15px] leading-[1.85] text-[#292622] sm:text-base modern:text-[#2D2419]">
                {item.text}
              </p>
              <p className="mt-4 border-t border-[#E5E0D5] pt-3 text-xs text-[#5C5850] modern:border-[#8A5E36]/25 modern:text-[#6B4E31]">
                সূত্র: {item.source}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Personal Reflection ("আমার ভাবনা") */}
      <div className="relative rounded-xl border border-[#E5E0D5] bg-[#FBF9F4] p-5 transition-all duration-200 sm:p-6 modern:rounded-[26px] modern-wood-board">
        <LeafSprig className="absolute right-4 top-3 h-8 w-10 opacity-85" />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor={`personal-note-${surah.number}`}
            className="font-serif-bn text-base font-bold text-[#1C1B18] modern:text-[#4A2B13]"
          >
            আমার ভাবনা — {surah.nameBangla}
          </label>
          {personalNote.trim().length > 0 && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#14533C] modern:font-semibold modern:text-[#276E32]">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>স্বয়ংক্রিয়ভাবে সংরক্ষিত</span>
            </span>
          )}
        </div>
        <p className="mt-1 text-xs text-[#5C5850] modern:text-[#6B4E31]">
          এই সূরা অধ্যয়ন থেকে আপনার নিজস্ব উপলব্ধি, আমলের সংকল্প বা নোট এখানে লিখে রাখুন।
        </p>
        <textarea
          id={`personal-note-${surah.number}`}
          rows={4}
          value={personalNote}
          onChange={(e) => onUpdatePersonalNote(surah.number, e.target.value)}
          placeholder="আপনার তাদাব্বুর বা শিক্ষণীয় পয়েন্ট লিখুন..."
          className="mt-3 w-full rounded-lg border border-[#D9D3C7] bg-white p-3.5 text-[15px] leading-relaxed text-[#1C1B18] placeholder:text-[#8A8478] focus:border-[#14533C] focus:outline-none focus:ring-2 focus:ring-[#14533C]/15 modern:rounded-2xl modern:border-2 modern:border-[#6D4523] modern:bg-[#FFFDF8] modern:shadow-[inset_0_2px_5px_rgba(109,69,35,0.08)] modern:focus:border-[#276E32] modern:focus:ring-[#276E32]/20"
        />
      </div>
    </section>
  );
}
