import { ArrowRight, Bookmark, Download } from 'lucide-react';
import type { SurahEntry } from '../types/surah';
import { buildStudyNotesMarkdown, toBanglaDigits } from '../utils/studyHelpers';
import { LeafSprig } from './NatureAccents';

interface NotesJournalViewProps {
  surahs: SurahEntry[];
  notesBySurah: Record<number, string>;
  bookmarkedNumbers: number[];
  studiedNumbers: number[];
  onUpdatePersonalNote: (surahNumber: number, note: string) => void;
  onToggleBookmark: (surahNumber: number) => void;
  onOpenSurah: (surahNumber: number) => void;
}

export function NotesJournalView({
  surahs,
  notesBySurah,
  bookmarkedNumbers,
  studiedNumbers,
  onUpdatePersonalNote,
  onToggleBookmark,
  onOpenSurah,
}: NotesJournalViewProps) {
  const bookmarkSet = new Set(bookmarkedNumbers);

  const surahsWithActivity = surahs.filter(
    (s) =>
      bookmarkSet.has(s.number) || (notesBySurah[s.number] ?? '').trim().length > 0
  );

  const handleDownloadNotes = () => {
    const content = buildStudyNotesMarkdown(surahs, notesBySurah, studiedNumbers);
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ek-nojore-quran-amar-bhabna.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E0D5] pb-5 modern:border-b-2 modern:border-[#6D4523]/25">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif-bn text-2xl font-bold text-[#14533C] sm:text-3xl modern:text-[#4A2B13]">
              আমার ভাবনা ও সংরক্ষিত সূরা
            </h1>
            <LeafSprig className="h-8 w-10 shrink-0" />
          </div>
          <p className="mt-1.5 text-sm text-[#5C5850] modern:text-[#5C442B]">
            সংরক্ষিত সূরাসমূহ এবং আপনার ব্যক্তিগত তাদাব্বুর ও অধ্যয়ন নোট।
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadNotes}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#14533C] bg-white px-4 text-sm font-medium text-[#14533C] whitespace-nowrap transition-all duration-200 hover:bg-[#14533C] hover:text-white modern-push-green modern:rounded-xl modern:font-bold"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>নোট ডাউনলোড করুন</span>
        </button>
      </div>

      {/* Bookmarked Summary */}
      <div className="mt-6 flex flex-wrap gap-6 text-sm text-[#5C5850] modern:text-[#5C442B]">
        <div className="tabular-nums-bn">
          সংরক্ষিত সূরা:{' '}
          <span className="font-bold text-[#1C1B18] modern:text-[#235F2D]">
            {toBanglaDigits(bookmarkedNumbers.length)}টি
          </span>
        </div>
        <div className="tabular-nums-bn">
          লিখিত নোট:{' '}
          <span className="font-bold text-[#1C1B18] modern:text-[#78350F]">
            {toBanglaDigits(
              Object.values(notesBySurah).filter((v) => v.trim().length > 0)
                .length
            )}
            টি
          </span>
        </div>
      </div>

      {/* List or Empty State */}
      {surahsWithActivity.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#E5E0D5] bg-white p-8 text-center modern:rounded-[26px] modern-parchment-scroll modern-bouncy-card">
          <h2 className="font-serif-bn text-lg font-bold text-[#1C1B18] modern:text-[#4A2B13]">
            এখনো কোনো সূরা সংরক্ষণ বা নোট লেখা হয়নি
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5C5850] modern:text-[#5C442B]">
            সূরা পাঠের সময় “সংরক্ষণ করুন” বোতামে ক্লিক করলে অথবা “আমার ভাবনা” ঘরে লিখলে তা এখানে প্রদর্শিত হবে।
          </p>
          <button
            type="button"
            onClick={() => onOpenSurah(70)}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#14533C] px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-[#0F402E] modern-push-green modern:rounded-xl modern:font-bold"
          >
            <span>সূরা মাআরিজ দিয়ে শুরু করুন</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {surahsWithActivity.map((surah) => {
            const isBookmarked = bookmarkSet.has(surah.number);
            const note = notesBySurah[surah.number] ?? '';
            return (
              <article
                key={surah.number}
                className="rounded-xl border border-[#E5E0D5] bg-white p-5 transition-all duration-200 sm:p-6 modern:rounded-[26px] modern-wood-board modern-bouncy-card"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif-bn text-lg font-bold text-[#14533C] modern:text-[#4A2B13]">
                      {surah.banglaNumber}. {surah.nameBangla}
                    </h2>
                    <div className="tabular-nums-bn mt-0.5 text-xs text-[#5C5850] modern:text-[#6B4E31]">
                      {surah.period} · {surah.ayahCountBangla} আয়াত
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(surah.number)}
                      aria-label={`${surah.nameBangla} বুকমার্ক পরিবর্তন`}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-all modern:rounded-xl ${
                        isBookmarked
                          ? 'border-[#9A5B13]/40 bg-[#9A5B13]/10 text-[#854D0E] modern-push-amber modern:font-bold'
                          : 'border-[#E5E0D5] bg-[#FBF9F4] text-[#5C5850] modern-push-cream'
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${
                          isBookmarked ? 'fill-current' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span>{isBookmarked ? 'সংরক্ষিত' : 'সংরক্ষণ'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenSurah(surah.number)}
                      className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#14533C] px-3 text-xs font-medium text-white transition-all hover:bg-[#0F402E] modern-push-green modern:rounded-xl modern:font-bold"
                    >
                      <span>সূরা দেখুন</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor={`journal-note-${surah.number}`}
                    className="block text-xs font-semibold text-[#5C5850] modern:text-[#6B4E31]"
                  >
                    ব্যক্তিগত নোট
                  </label>
                  <textarea
                    id={`journal-note-${surah.number}`}
                    rows={3}
                    value={note}
                    onChange={(e) =>
                      onUpdatePersonalNote(surah.number, e.target.value)
                    }
                    placeholder="এই সূরা সম্পর্কে আপনার নোট লিখুন..."
                    className="mt-1.5 w-full rounded-lg border border-[#D9D3C7] bg-[#FBF9F4] p-3 text-sm leading-relaxed text-[#1C1B18] focus:border-[#14533C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14533C]/15 modern:rounded-2xl modern:border-2 modern:border-[#6D4523] modern:bg-[#FFFDF8] modern:focus:border-[#276E32] modern:focus:ring-[#276E32]/20"
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
