import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Flame,
  HelpCircle,
  Layers,
  RotateCcw,
  Shuffle,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import type {
  FlashcardProgressState,
  PracticeTab,
  QuizStatsState,
  RevelationPeriod,
  StreakState,
  SurahEntry,
} from '../types/surah';
import {
  type QuizCategory,
  type QuizQuestion,
  buildFlashcardDeck,
  calculateStreakStats,
  generateQuizQuestions,
} from '../utils/practiceHelpers';
import { toBanglaDigits } from '../utils/studyHelpers';
import { LeafSprig } from './NatureAccents';

interface PracticeViewProps {
  surahs: SurahEntry[];
  studiedNumbers: number[];
  streakState: StreakState;
  quizStats: QuizStatsState;
  flashcardProgress: FlashcardProgressState;
  initialTab?: PracticeTab;
  onRecordActivity: (amount?: number) => void;
  onUpdateDailyGoal: (goal: number) => void;
  onCompleteQuiz: (correctCount: number, totalCount: number) => void;
  onMarkFlashcard: (surahNumber: number, status: 'known' | 'review') => void;
  onResetFlashcards: () => void;
  onOpenSurah: (surahNumber: number) => void;
}

const QUIZ_CATEGORIES: Array<{ id: QuizCategory; label: string }> = [
  { id: 'mixed', label: 'মিশ্র কুইজ' },
  { id: 'centralTheme', label: 'সেন্ট্রাল থিম' },
  { id: 'nameOrigin', label: 'নামের রহস্য' },
  { id: 'ayahCount', label: 'আয়াত সংখ্যা' },
  { id: 'revelationOrder', label: 'তারতীব বিন-নুযুল' },
  { id: 'period', label: 'মাক্কি / মাদানি' },
];

export function PracticeView({
  surahs,
  studiedNumbers,
  streakState,
  quizStats,
  flashcardProgress,
  initialTab = 'quiz',
  onRecordActivity,
  onUpdateDailyGoal,
  onCompleteQuiz,
  onMarkFlashcard,
  onResetFlashcards,
  onOpenSurah,
}: PracticeViewProps) {
  const [activeTab, setActiveTab] = useState<PracticeTab>(initialTab);

  // Quiz state
  const [quizCategory, setQuizCategory] = useState<QuizCategory>('mixed');
  const [quizPeriod, setQuizPeriod] = useState<'all' | RevelationPeriod>('all');
  const [quizCount, setQuizCount] = useState<number>(5);
  const [quizOnlyStudied, setQuizOnlyStudied] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizPhase, setQuizPhase] = useState<'setup' | 'running' | 'result'>(
    'setup'
  );

  // Flashcard state
  const [cardPeriod, setCardPeriod] = useState<'all' | RevelationPeriod>('all');
  const [deckMode, setDeckMode] = useState<'all' | 'due'>('all');
  const [promptMode, setPromptMode] = useState<'nameToTheme' | 'themeToName'>(
    'nameToTheme'
  );
  const [shuffleSeed, setShuffleSeed] = useState<number | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const streakSummary = useMemo(
    () => calculateStreakStats(streakState),
    [streakState]
  );

  const flashcardDeck = useMemo(
    () =>
      buildFlashcardDeck(surahs, {
        periodFilter: cardPeriod,
        deckMode,
        progress: flashcardProgress,
        shuffled: shuffleSeed !== null,
        seed: shuffleSeed ?? undefined,
      }),
    [surahs, cardPeriod, deckMode, flashcardProgress, shuffleSeed]
  );

  const safeCardIndex =
    flashcardDeck.length > 0
      ? Math.min(cardIndex, flashcardDeck.length - 1)
      : 0;
  const activeCard = flashcardDeck[safeCardIndex] ?? null;

  useEffect(() => {
    setIsFlipped(false);
  }, [safeCardIndex, promptMode, activeTab]);

  // Keyboard shortcuts for flashcards
  useEffect(() => {
    if (activeTab !== 'flashcards' || !activeCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        setCardIndex((prev) =>
          prev < flashcardDeck.length - 1 ? prev + 1 : 0
        );
      } else if (e.key === 'ArrowLeft') {
        setCardIndex((prev) =>
          prev > 0 ? prev - 1 : flashcardDeck.length - 1
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, activeCard, flashcardDeck.length]);

  const startQuiz = (customQuestions?: QuizQuestion[]) => {
    const qs =
      customQuestions ??
      generateQuizQuestions(surahs, {
        category: quizCategory,
        periodFilter: quizPeriod,
        onlyStudied: quizOnlyStudied,
        studiedNumbers,
        count: quizCount,
        seed: Date.now(),
      });
    setQuizQuestions(qs);
    setQuizIndex(0);
    setSelectedOption(null);
    setAnswers({});
    setQuizPhase('running');
  };

  const currentQuestion = quizQuestions[quizIndex];

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionIdx);
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
  };

  const handleNextQuestion = () => {
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex((prev) => prev + 1);
      setSelectedOption(null);
      return;
    }
    const correct = quizQuestions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    onCompleteQuiz(correct, quizQuestions.length);
    setQuizPhase('result');
  };

  const wrongQuestions = useMemo(
    () => quizQuestions.filter((q) => answers[q.id] !== q.correctIndex),
    [quizQuestions, answers]
  );

  const quizCorrectCount = quizQuestions.length - wrongQuestions.length;

  const knownCount = flashcardProgress.knownNumbers.length;
  const reviewCount = flashcardProgress.reviewNumbers.length;

  const goalPct = Math.min(
    100,
    Math.round((streakSummary.todayCount / Math.max(1, streakSummary.dailyGoal)) * 100)
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E5E0D5] pb-5 modern:border-b-2 modern:border-[#6D4523]/25">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-bn text-2xl font-bold text-[#14533C] sm:text-3xl modern:text-[#4A2B13] dark:modern:text-amber-200">
                চর্চা ও রিভিশন ল্যাব
              </h1>
              <LeafSprig className="h-8 w-10 shrink-0" />
            </div>
            <p className="mt-1.5 text-sm text-[#5C5850] modern:text-[#5C442B] dark:modern:text-[#C8BFA8]">
              কুইজ, ফ্ল্যাশকার্ড এবং দৈনিক স্ট্রিক ট্র্যাকারের মাধ্যমে ১১৪টি সূরার মূল শিক্ষা সহজে মনে রাখুন।
            </p>
          </div>

          {/* Sub-tabs */}
          <div
            role="tablist"
            aria-label="চর্চা বিভাগ"
            className="inline-flex flex-wrap rounded-lg bg-[#EDE8DD] p-1 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#E7D4AB]"
          >
            {(
              [
                { id: 'quiz', label: 'কুইজ', icon: HelpCircle },
                { id: 'flashcards', label: 'ফ্ল্যাশকার্ড', icon: Layers },
                { id: 'streak', label: 'দৈনিক স্ট্রিক', icon: Flame },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-xs font-semibold whitespace-nowrap transition-all sm:text-sm modern:rounded-lg ${
                    active
                      ? 'bg-white text-[#14533C] shadow-xs modern-push-green'
                      : 'text-[#5C5850] hover:text-[#1C1B18] modern:text-[#4B311A]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* TAB 1: QUIZ */}
      {activeTab === 'quiz' && (
        <div className="mt-6">
          {quizPhase === 'setup' && (
            <div className="space-y-6">
              {/* Quick Stats Strip */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E5E0D5] bg-white p-4 modern:rounded-2xl modern-cartoon-card">
                  <div className="text-xs text-[#5C5850]">সম্পন্ন কুইজ</div>
                  <div className="tabular-nums-bn font-serif-bn mt-1 text-2xl font-bold text-[#14533C]">
                    {toBanglaDigits(quizStats.totalCompleted)}টি
                  </div>
                </div>
                <div className="rounded-xl border border-[#E5E0D5] bg-white p-4 modern:rounded-2xl modern-cartoon-amber">
                  <div className="text-xs text-[#5C5850]">সর্বোচ্চ স্কোর</div>
                  <div className="tabular-nums-bn font-serif-bn mt-1 text-2xl font-bold text-[#9A5B13]">
                    {toBanglaDigits(quizStats.bestPercentage)}%
                  </div>
                </div>
                <div className="rounded-xl border border-[#E5E0D5] bg-white p-4 modern:rounded-2xl modern-cartoon-sky">
                  <div className="text-xs text-[#5C5850]">বর্তমান স্ট্রিক</div>
                  <div className="tabular-nums-bn font-serif-bn mt-1 text-2xl font-bold text-[#1C1B18]">
                    {toBanglaDigits(streakSummary.currentStreak)} দিন
                  </div>
                </div>
              </div>

              {/* Quiz Setup Panel */}
              <section className="rounded-xl border border-[#E5E0D5] bg-[#FBF9F4] p-5 sm:p-6 modern:rounded-[26px] modern-wood-board">
                <h2 className="font-serif-bn text-lg font-bold text-[#1C1B18]">
                  কুইজ সেটিংস নির্বাচন করুন
                </h2>

                <div className="mt-4 space-y-4">
                  <div>
                    <span className="mb-2 block text-xs font-semibold text-[#1C1B18]">
                      প্রশ্নের ধরন
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {QUIZ_CATEGORIES.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setQuizCategory(c.id)}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-all ${
                            quizCategory === c.id
                              ? 'border-[#14533C] bg-[#14533C] text-white'
                              : 'border-[#D9D3C7] bg-white text-[#5C5850] hover:border-[#14533C] hover:text-[#14533C]'
                          }`}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <span className="mb-2 block text-xs font-semibold text-[#1C1B18]">
                        সূরার যুগ
                      </span>
                      <div className="inline-flex rounded-lg bg-[#EDE8DD] p-1">
                        {(['all', 'মাক্কি', 'মাদানি'] as const).map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setQuizPeriod(p)}
                            className={`h-8 rounded-md px-3 text-xs font-semibold transition-all ${
                              quizPeriod === p
                                ? 'bg-white text-[#14533C] shadow-xs'
                                : 'text-[#5C5850]'
                            }`}
                          >
                            {p === 'all' ? 'সব সূরা' : p}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="mb-2 block text-xs font-semibold text-[#1C1B18]">
                        প্রশ্ন সংখ্যা
                      </span>
                      <div className="inline-flex rounded-lg bg-[#EDE8DD] p-1">
                        {[5, 10, 15].map((cnt) => (
                          <button
                            key={cnt}
                            type="button"
                            onClick={() => setQuizCount(cnt)}
                            className={`tabular-nums-bn h-8 rounded-md px-3.5 text-xs font-semibold transition-all ${
                              quizCount === cnt
                                ? 'bg-white text-[#14533C] shadow-xs'
                                : 'text-[#5C5850]'
                            }`}
                          >
                            {toBanglaDigits(cnt)}টি
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {studiedNumbers.length >= 4 && (
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#1C1B18]">
                      <input
                        type="checkbox"
                        checked={quizOnlyStudied}
                        onChange={(e) => setQuizOnlyStudied(e.target.checked)}
                        className="h-4 w-4 rounded accent-[#14533C]"
                      />
                      <span>
                        শুধু আমার পড়া সূরাগুলো থেকেই প্রশ্ন করুন ({toBanglaDigits(studiedNumbers.length)}টি)
                      </span>
                    </label>
                  )}

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => startQuiz()}
                      className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#14533C] px-6 text-sm font-semibold text-white transition-all hover:bg-[#0F402E] modern-push-green modern:rounded-xl"
                    >
                      <span>কুইজ শুরু করুন</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </section>
            </div>
          )}

          {quizPhase === 'running' && currentQuestion && (
            <div className="space-y-5">
              {/* Progress Bar */}
              <div className="flex items-center justify-between text-xs font-semibold text-[#5C5850]">
                <span>
                  প্রশ্ন {toBanglaDigits(quizIndex + 1)} /{' '}
                  {toBanglaDigits(quizQuestions.length)}
                </span>
                <span className="rounded bg-[#14533C]/10 px-2 py-0.5 text-[#14533C]">
                  {currentQuestion.categoryLabel}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#EDE8DD]">
                <div
                  className="h-full bg-[#14533C] transition-all duration-300"
                  style={{
                    width: `${((quizIndex + 1) / quizQuestions.length) * 100}%`,
                  }}
                />
              </div>

              {/* Question Card */}
              <article className="rounded-xl border border-[#E5E0D5] bg-white p-5 sm:p-7 modern:rounded-[26px] modern-parchment-scroll">
                <h2 className="font-serif-bn text-lg font-bold leading-relaxed text-[#1C1B18] sm:text-xl">
                  {currentQuestion.prompt}
                </h2>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {currentQuestion.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;
                    const answered = selectedOption !== null;

                    let styleClass =
                      'border-[#D9D3C7] bg-[#FBF9F4] text-[#1C1B18] hover:border-[#14533C] hover:bg-[#14533C]/5';
                    if (answered) {
                      if (isCorrect) {
                        styleClass =
                          'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-900/40 dark:text-emerald-100';
                      } else if (isPicked && !isCorrect) {
                        styleClass =
                          'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-900/35 dark:text-rose-100';
                      } else {
                        styleClass = 'border-[#E5E0D5] bg-[#FBF9F4] opacity-65';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => handleSelectOption(idx)}
                        className={`flex min-h-12 items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition-all ${styleClass}`}
                      >
                        <span>{opt}</span>
                        {answered && isCorrect && (
                          <CheckCircle2
                            className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                        )}
                        {answered && isPicked && !isCorrect && (
                          <XCircle
                            className="h-5 w-5 shrink-0 text-rose-500 dark:text-rose-400"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-5 rounded-lg border border-[#E5E0D5] bg-[#FBF9F4] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-sm font-bold ${
                          selectedOption === currentQuestion.correctIndex
                            ? 'text-[#14533C]'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {selectedOption === currentQuestion.correctIndex
                          ? 'সঠিক উত্তর!'
                          : 'ভুল উত্তর — সঠিক ব্যাখ্যা দেখুন:'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenSurah(currentQuestion.surahNumber)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#14533C] hover:underline"
                      >
                        <span>সূরাটি খুলুন</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5C5850]">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setQuizPhase('setup')}
                    className="h-10 rounded-lg border border-[#D9D3C7] bg-white px-4 text-xs font-semibold text-[#5C5850] hover:text-[#1C1B18]"
                  >
                    বাতিল করুন
                  </button>
                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={handleNextQuestion}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#14533C] px-5 text-sm font-semibold text-white transition-all hover:bg-[#0F402E] disabled:cursor-not-allowed disabled:opacity-40 modern-push-green modern:rounded-xl"
                  >
                    <span>
                      {quizIndex < quizQuestions.length - 1
                        ? 'পরবর্তী প্রশ্ন'
                        : 'ফলাফল দেখুন'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </div>
          )}

          {quizPhase === 'result' && (
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-6 text-center sm:p-8 modern:rounded-[26px] modern-wood-board">
              <Trophy
                className="mx-auto h-10 w-10 text-[#9A5B13]"
                aria-hidden="true"
              />
              <h2 className="font-serif-bn mt-3 text-2xl font-bold text-[#14533C]">
                কুইজ সম্পন্ন হয়েছে!
              </h2>
              <p className="tabular-nums-bn mt-2 text-lg font-bold text-[#1C1B18]">
                স্কোর: {toBanglaDigits(quizCorrectCount)} /{' '}
                {toBanglaDigits(quizQuestions.length)} (
                {toBanglaDigits(
                  Math.round(
                    (quizCorrectCount / Math.max(1, quizQuestions.length)) * 100
                  )
                )}
                %)
              </p>
              <p className="mt-1 text-sm text-[#5C5850]">
                আজকের দৈনিক স্ট্রিক লগে আপনার এই চর্চাটি যুক্ত হয়েছে।
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {wrongQuestions.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startQuiz(wrongQuestions)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#9A5B13] bg-[#9A5B13]/10 px-4 text-sm font-semibold text-[#9A5B13] hover:bg-[#9A5B13]/15"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>
                      ভুলগুলো আবার চেষ্টা ({toBanglaDigits(wrongQuestions.length)}টি)
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startQuiz()}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#14533C] px-5 text-sm font-semibold text-white hover:bg-[#0F402E] modern-push-green modern:rounded-xl"
                >
                  <span>নতুন কুইজ শুরু</span>
                </button>
                <button
                  type="button"
                  onClick={() => setQuizPhase('setup')}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#D9D3C7] bg-white px-4 text-sm font-semibold text-[#1C1B18]"
                >
                  সেটিংসে ফিরুন
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: FLASHCARDS */}
      {activeTab === 'flashcards' && (
        <div className="mt-6 space-y-5">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E0D5] bg-[#FBF9F4] p-3.5 sm:p-4 modern:rounded-2xl modern-wood-board">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg bg-[#EDE8DD] p-1">
                {(['all', 'due'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setDeckMode(m);
                      setCardIndex(0);
                    }}
                    className={`h-8 rounded-md px-3 text-xs font-semibold ${
                      deckMode === m
                        ? 'bg-white text-[#14533C] shadow-xs'
                        : 'text-[#5C5850]'
                    }`}
                  >
                    {m === 'all' ? 'সব কার্ড' : 'রিভিশন বাকি'}
                  </button>
                ))}
              </div>

              <div className="inline-flex rounded-lg bg-[#EDE8DD] p-1">
                {(['all', 'মাক্কি', 'মাদানি'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setCardPeriod(p);
                      setCardIndex(0);
                    }}
                    className={`h-8 rounded-md px-2.5 text-xs font-semibold ${
                      cardPeriod === p
                        ? 'bg-white text-[#14533C] shadow-xs'
                        : 'text-[#5C5850]'
                    }`}
                  >
                    {p === 'all' ? 'সব যুগ' : p}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setPromptMode((prev) =>
                    prev === 'nameToTheme' ? 'themeToName' : 'nameToTheme'
                  )
                }
                className="h-8 rounded-lg border border-[#D9D3C7] bg-white px-3 text-xs font-semibold text-[#1C1B18] hover:border-[#14533C]"
              >
                {promptMode === 'nameToTheme'
                  ? 'নাম → থিম'
                  : 'থিম → নাম'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShuffleSeed(Date.now());
                  setCardIndex(0);
                }}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#D9D3C7] bg-white px-3 text-xs font-semibold text-[#1C1B18] hover:border-[#14533C]"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>মিশান</span>
              </button>
              {(knownCount > 0 || reviewCount > 0) && (
                <button
                  type="button"
                  onClick={onResetFlashcards}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#D9D3C7] bg-white px-2.5 text-xs font-medium text-[#5C5850] hover:text-rose-600"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>রিসেট</span>
                </button>
              )}
            </div>
          </div>

          {/* Progress summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5850]">
            <span className="tabular-nums-bn font-semibold">
              কার্ড {flashcardDeck.length > 0 ? toBanglaDigits(safeCardIndex + 1) : '০'}{' '}
              / {toBanglaDigits(flashcardDeck.length)}
            </span>
            <span className="tabular-nums-bn">
              মনে আছে: <strong className="text-[#14533C]">{toBanglaDigits(knownCount)}</strong> · আবার পড়ব:{' '}
              <strong className="text-[#9A5B13]">{toBanglaDigits(reviewCount)}</strong>
            </span>
          </div>

          {/* 3D Flip Card */}
          {activeCard ? (
            <div className="space-y-4">
              <div
                className="flashcard-scene mx-auto max-w-2xl cursor-pointer"
                onClick={() => setIsFlipped((prev) => !prev)}
                role="button"
                tabIndex={0}
                aria-label="ফ্ল্যাশকার্ড উল্টাতে ক্লিক করুন"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setIsFlipped((prev) => !prev);
                }}
              >
                <div
                  className={`flashcard-inner grid w-full ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                >
                  {/* FRONT */}
                  <div className="flashcard-face col-start-1 row-start-1 flex min-h-[340px] flex-col items-center justify-center rounded-2xl border-2 border-[#E5E0D5] bg-white p-6 text-center shadow-sm sm:min-h-[360px] sm:p-8 modern:rounded-[28px] modern-parchment-scroll">
                    <span className="rounded-md bg-[#14533C]/10 px-2.5 py-1 text-xs font-semibold text-[#14533C]">
                      {promptMode === 'nameToTheme'
                        ? `সূরা নং ${activeCard.banglaNumber} · ${activeCard.period}`
                        : 'এই থিমটি কোন সূরার?'}
                    </span>

                    {promptMode === 'nameToTheme' ? (
                      <>
                        <div className="font-arabic mt-5 text-4xl text-[#9A5B13] sm:text-5xl">
                          {activeCard.nameArabic}
                        </div>
                        <h2 className="font-serif-bn mt-3 text-3xl font-bold text-[#14533C]">
                          {activeCard.nameBangla}
                        </h2>
                        <p className="mt-2 text-xs text-[#5C5850]">
                          {activeCard.ayahCountBangla} আয়াত · নাযিল ক্রম{' '}
                          {toBanglaDigits(activeCard.revelationOrder)}
                        </p>
                      </>
                    ) : (
                      <p className="font-serif-bn mt-6 max-w-lg text-xl font-bold leading-relaxed text-[#14533C]">
                        “{activeCard.centralTheme ?? activeCard.majorThemes[0]}”
                      </p>
                    )}

                    <span className="mt-6 text-xs font-medium text-[#736E64]">
                      উত্তর দেখতে কার্ডে ক্লিক করুন বা Space চাপুন
                    </span>
                  </div>

                  {/* BACK */}
                  <div className="flashcard-face flashcard-back col-start-1 row-start-1 flex min-h-[340px] flex-col justify-between rounded-2xl border-2 border-[#14533C] bg-[#FBF9F4] p-6 shadow-sm sm:min-h-[360px] sm:p-7 modern:rounded-[28px] modern-cartoon-card">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E0D5] pb-2.5">
                        <span className="font-serif-bn text-lg font-bold text-[#14533C]">
                          {activeCard.banglaNumber}. {activeCard.nameBangla}
                        </span>
                        <span className="text-xs font-semibold text-[#9A5B13]">
                          {activeCard.period} · {activeCard.ayahCountBangla} আয়াত · নাযিল{' '}
                          {toBanglaDigits(activeCard.revelationOrder)}
                        </span>
                      </div>
                      <p className="mt-3 text-sm font-semibold text-[#1C1B18]">
                        সেন্ট্রাল থিম:{' '}
                        <span className="font-normal text-[#5C5850]">
                          {activeCard.centralTheme ?? activeCard.majorThemes[0]}
                        </span>
                      </p>
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#1C1B18] sm:text-sm">
                        {activeCard.majorThemes.map((t, i) => (
                          <li key={i}>{t}</li>
                        ))}
                      </ul>
                      <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#5C5850]">
                        <strong>নামের রহস্য:</strong> {activeCard.nameOrigin}
                      </p>
                    </div>

                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenSurah(activeCard.number);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#14533C] hover:underline"
                      >
                        <span>সম্পূর্ণ সূরা পড়ুন</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Flashcard Controls */}
              <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setCardIndex((prev) =>
                      prev > 0 ? prev - 1 : flashcardDeck.length - 1
                    )
                  }
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#D9D3C7] bg-white px-4 text-xs font-semibold text-[#1C1B18] hover:border-[#14533C]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>আগেরটি</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onMarkFlashcard(activeCard.number, 'review');
                      setCardIndex((prev) =>
                        prev < flashcardDeck.length - 1 ? prev + 1 : 0
                      );
                    }}
                    className="h-10 rounded-lg border border-[#9A5B13]/40 bg-[#9A5B13]/10 px-4 text-xs font-semibold text-[#9A5B13] hover:bg-[#9A5B13]/20"
                  >
                    আবার পড়ব
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onMarkFlashcard(activeCard.number, 'known');
                      setCardIndex((prev) =>
                        prev < flashcardDeck.length - 1 ? prev + 1 : 0
                      );
                    }}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#14533C] px-4 text-xs font-semibold text-white hover:bg-[#0F402E] modern-push-green modern:rounded-xl"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>মনে আছে</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setCardIndex((prev) =>
                      prev < flashcardDeck.length - 1 ? prev + 1 : 0
                    )
                  }
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#D9D3C7] bg-white px-4 text-xs font-semibold text-[#1C1B18] hover:border-[#14533C]"
                >
                  <span>পরেরটি</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-8 text-center">
              <h3 className="font-serif-bn text-lg font-bold text-[#14533C]">
                এই ফিল্টারে কোনো রিভিশন বাকি নেই!
              </h3>
              <p className="mt-2 text-sm text-[#5C5850]">
                দারুণ! সব কার্ড “মনে আছে” হিসেবে চিহ্নিত করেছেন।
              </p>
              <button
                type="button"
                onClick={() => setDeckMode('all')}
                className="mt-4 h-10 rounded-lg bg-[#14533C] px-5 text-sm font-semibold text-white"
              >
                সব কার্ড আবার দেখুন
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: DAILY STREAK */}
      {activeTab === 'streak' && (
        <div className="mt-6 space-y-6">
          {/* KPI Strip */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E5E0D5] bg-white p-5 modern:rounded-2xl modern-cartoon-amber">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#9A5B13]">
                <Flame className="h-4 w-4" aria-hidden="true" />
                <span>বর্তমান স্ট্রিক</span>
              </div>
              <div className="tabular-nums-bn font-serif-bn mt-2 text-3xl font-bold text-[#9A5B13]">
                {toBanglaDigits(streakSummary.currentStreak)} দিন
              </div>
              <p className="mt-1 text-xs text-[#5C5850]">
                ধারাবাহিক চর্চা বজায় রাখুন
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E0D5] bg-white p-5 modern:rounded-2xl modern-cartoon-card">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#14533C]">
                <Trophy className="h-4 w-4" aria-hidden="true" />
                <span>সর্বোচ্চ স্ট্রিক</span>
              </div>
              <div className="tabular-nums-bn font-serif-bn mt-2 text-3xl font-bold text-[#14533C]">
                {toBanglaDigits(streakSummary.bestStreak)} দিন
              </div>
              <p className="mt-1 text-xs text-[#5C5850]">
                মোট সক্রিয় দিন: {toBanglaDigits(streakSummary.totalActiveDays)}
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E0D5] bg-white p-5 modern:rounded-2xl modern-cartoon-sky">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1C1B18]">
                <Target className="h-4 w-4" aria-hidden="true" />
                <span>আজকের লক্ষ্য</span>
              </div>
              <div className="tabular-nums-bn font-serif-bn mt-2 text-3xl font-bold text-[#1C1B18]">
                {toBanglaDigits(streakSummary.todayCount)} /{' '}
                {toBanglaDigits(streakSummary.dailyGoal)}
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EDE8DD]">
                <div
                  className="h-full bg-[#14533C] transition-all duration-300"
                  style={{ width: `${goalPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Goal selector + 14-day heatmap */}
          <section className="rounded-xl border border-[#E5E0D5] bg-white p-5 sm:p-6 modern:rounded-[26px] modern-wood-board">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E0D5] pb-4">
              <div>
                <h2 className="font-serif-bn text-lg font-bold text-[#1C1B18]">
                  গত ১৪ দিনের চর্চা ও অগ্রগতি
                </h2>
                <p className="text-xs text-[#5C5850]">
                  সূরা সম্পন্ন করলে, কুইজ দিলে বা ফ্ল্যাশকার্ড রিভিশন করলে স্বয়ংক্রিয়ভাবে হিসাব যুক্ত হয়।
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#5C5850]">দৈনিক লক্ষ্য:</span>
                {[1, 2, 3, 5].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => onUpdateDailyGoal(g)}
                    className={`tabular-nums-bn h-8 w-8 rounded-lg border text-xs font-bold transition-all ${
                      streakState.dailyGoal === g
                        ? 'border-[#14533C] bg-[#14533C] text-white'
                        : 'border-[#D9D3C7] bg-[#FBF9F4] text-[#5C5850]'
                    }`}
                  >
                    {toBanglaDigits(g)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-7 gap-2 sm:grid-cols-[repeat(14,minmax(0,1fr))]">
              {streakSummary.last14Days.map((day) => {
                const level =
                  day.count === 0
                    ? 'bg-[#EDE8DD] text-[#736E64]'
                    : day.goalMet
                      ? 'bg-[#14533C] text-white'
                      : 'bg-[#14533C]/40 text-[#1C1B18]';
                return (
                  <div
                    key={day.dateKey}
                    title={`${day.dateKey}: ${toBanglaDigits(day.count)} কার্যক্রম`}
                    className={`flex aspect-square flex-col items-center justify-center rounded-lg text-[11px] font-bold transition-all ${level} ${
                      day.isToday
                        ? 'ring-2 ring-[#9A5B13] ring-offset-2 dark:ring-amber-400 dark:ring-offset-[#1f1a14]'
                        : ''
                    }`}
                  >
                    <span className="tabular-nums-bn">{day.dayNumberBangla}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D5] pt-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('quiz')}
                  className="h-9 rounded-lg bg-[#14533C] px-4 text-xs font-semibold text-white hover:bg-[#0F402E]"
                >
                  কুইজ দিয়ে স্ট্রিক বাড়ান
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('flashcards')}
                  className="h-9 rounded-lg border border-[#D9D3C7] bg-white px-4 text-xs font-semibold text-[#1C1B18] hover:border-[#14533C]"
                >
                  ফ্ল্যাশকার্ড পড়ুন
                </button>
              </div>
              <button
                type="button"
                onClick={() => onRecordActivity(1)}
                className="h-9 rounded-lg border border-[#9A5B13]/40 bg-[#9A5B13]/10 px-3.5 text-xs font-semibold text-[#9A5B13] hover:bg-[#9A5B13]/20"
              >
                + আজকের পড়া নথিভুক্ত করুন
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
