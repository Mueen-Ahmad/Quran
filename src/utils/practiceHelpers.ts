import type {
  FlashcardProgressState,
  RevelationPeriod,
  StreakState,
  SurahEntry,
} from '../types/surah';
import { toBanglaDigits } from './studyHelpers';

export type QuizCategory =
  | 'mixed'
  | 'period'
  | 'ayahCount'
  | 'revelationOrder'
  | 'centralTheme'
  | 'nameOrigin';

export interface QuizQuestion {
  id: string;
  surahNumber: number;
  category: Exclude<QuizCategory, 'mixed'>;
  categoryLabel: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StreakDayPoint {
  dateKey: string;
  dayNumberBangla: string;
  count: number;
  goalMet: boolean;
  isToday: boolean;
}

export interface StreakSummary {
  currentStreak: number;
  bestStreak: number;
  todayCount: number;
  dailyGoal: number;
  goalMet: boolean;
  totalActiveDays: number;
  last14Days: StreakDayPoint[];
}

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function shiftDateKey(dateKey: string, offsetDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + offsetDays);
  return getLocalDateKey(dt);
}

export function createDefaultStreakState(): StreakState {
  return {
    dailyGoal: 2,
    activityByDate: {},
    bestStreak: 0,
  };
}

export function normalizeStreakState(raw: unknown): StreakState {
  if (!raw || typeof raw !== 'object') return createDefaultStreakState();
  const obj = raw as Partial<StreakState>;
  const dailyGoal =
    typeof obj.dailyGoal === 'number' && obj.dailyGoal >= 1 && obj.dailyGoal <= 20
      ? Math.round(obj.dailyGoal)
      : 2;
  const activityByDate: Record<string, number> = {};
  if (obj.activityByDate && typeof obj.activityByDate === 'object') {
    for (const [k, v] of Object.entries(obj.activityByDate)) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && typeof v === 'number' && v > 0) {
        activityByDate[k] = Math.round(v);
      }
    }
  }
  const bestStreak =
    typeof obj.bestStreak === 'number' && obj.bestStreak >= 0
      ? Math.round(obj.bestStreak)
      : 0;
  return { dailyGoal, activityByDate, bestStreak };
}

export function recordDailyActivity(
  state: StreakState,
  dateKey: string,
  amount = 1
): StreakState {
  const safeAmount = Math.max(1, Math.round(amount));
  const nextActivity = {
    ...state.activityByDate,
    [dateKey]: (state.activityByDate[dateKey] ?? 0) + safeAmount,
  };
  const nextState: StreakState = {
    ...state,
    activityByDate: nextActivity,
  };
  const summary = calculateStreakStats(nextState, dateKey);
  return {
    ...nextState,
    bestStreak: Math.max(state.bestStreak, summary.currentStreak),
  };
}

export function calculateStreakStats(
  state: StreakState,
  todayKey: string = getLocalDateKey()
): StreakSummary {
  const todayCount = state.activityByDate[todayKey] ?? 0;
  const goalMet = todayCount >= state.dailyGoal;

  // Walk backwards from today (or yesterday if today hasn't started yet)
  let currentStreak = 0;
  let cursor = todayCount > 0 ? todayKey : shiftDateKey(todayKey, -1);
  while ((state.activityByDate[cursor] ?? 0) > 0) {
    currentStreak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  // Compute historical max consecutive active days
  const activeDates = Object.entries(state.activityByDate)
    .filter(([, count]) => count > 0)
    .map(([key]) => key)
    .sort();

  let running = 0;
  let computedBest = 0;
  let prevKey: string | null = null;
  for (const key of activeDates) {
    if (prevKey && shiftDateKey(prevKey, 1) === key) {
      running += 1;
    } else {
      running = 1;
    }
    computedBest = Math.max(computedBest, running);
    prevKey = key;
  }

  const last14Days: StreakDayPoint[] = [];
  for (let i = 13; i >= 0; i--) {
    const key = shiftDateKey(todayKey, -i);
    const count = state.activityByDate[key] ?? 0;
    const dayNum = Number(key.slice(8, 10));
    last14Days.push({
      dateKey: key,
      dayNumberBangla: toBanglaDigits(dayNum),
      count,
      goalMet: count >= state.dailyGoal,
      isToday: i === 0,
    });
  }

  return {
    currentStreak,
    bestStreak: Math.max(state.bestStreak, computedBest, currentStreak),
    todayCount,
    dailyGoal: state.dailyGoal,
    goalMet,
    totalActiveDays: activeDates.length,
    last14Days,
  };
}

function deterministicShuffle<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  let s = seed >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function pickDistractors(
  pool: readonly SurahEntry[],
  target: SurahEntry,
  count: number,
  seed: number,
  extract: (s: SurahEntry) => string
): string[] {
  const targetVal = extract(target);
  const candidates = deterministicShuffle(
    pool.filter((s) => s.number !== target.number),
    seed
  );
  const chosen: string[] = [];
  const seen = new Set<string>([targetVal]);
  for (const c of candidates) {
    const val = extract(c).trim();
    if (val && !seen.has(val)) {
      seen.add(val);
      chosen.push(val);
      if (chosen.length >= count) break;
    }
  }
  return chosen;
}

function shortenText(text: string, maxLen = 96): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen).trim()}…`;
}

export function generateQuizQuestions(
  allSurahs: readonly SurahEntry[],
  options: {
    category: QuizCategory;
    periodFilter?: 'all' | RevelationPeriod;
    onlyStudied?: boolean;
    studiedNumbers?: readonly number[];
    count: number;
    seed?: number;
  }
): QuizQuestion[] {
  const studiedSet = new Set(options.studiedNumbers ?? []);
  let pool = [...allSurahs];
  if (options.periodFilter && options.periodFilter !== 'all') {
    pool = pool.filter((s) => s.period === options.periodFilter);
  }
  if (options.onlyStudied && studiedSet.size > 0) {
    const studiedPool = pool.filter((s) => studiedSet.has(s.number));
    if (studiedPool.length >= 4) pool = studiedPool;
  }
  if (pool.length === 0) pool = [...allSurahs];

  const seed = options.seed ?? Date.now();
  const shuffledPool = deterministicShuffle(pool, seed);
  const targetCount = Math.min(options.count, shuffledPool.length);

  const mixedCategories: Array<Exclude<QuizCategory, 'mixed'>> = [
    'centralTheme',
    'ayahCount',
    'revelationOrder',
    'period',
    'nameOrigin',
  ];

  const questions: QuizQuestion[] = [];

  for (let i = 0; i < targetCount; i++) {
    const surah = shuffledPool[i];
    const qSeed = seed + i * 97;
    let cat: Exclude<QuizCategory, 'mixed'> =
      options.category === 'mixed'
        ? mixedCategories[i % mixedCategories.length]
        : options.category;

    if (cat === 'centralTheme' && !surah.centralTheme) {
      cat = 'nameOrigin';
    }

    if (cat === 'period') {
      const correct = surah.period;
      const opts = ['মাক্কি', 'মাদানি'];
      questions.push({
        id: `q-${surah.number}-period-${i}`,
        surahNumber: surah.number,
        category: 'period',
        categoryLabel: 'যুগ পরিচিতি',
        prompt: `${surah.nameBangla} (সূরা ${surah.banglaNumber}) কোন যুগে নাযিল হয়েছে?`,
        options: opts,
        correctIndex: opts.indexOf(correct),
        explanation: `${surah.nameBangla} একটি ${surah.period} সূরা (${surah.revelationStage})।`,
      });
      continue;
    }

    if (cat === 'ayahCount') {
      const correct = `${surah.ayahCountBangla} আয়াত`;
      const distractors = pickDistractors(
        allSurahs,
        surah,
        3,
        qSeed,
        (s) => `${s.ayahCountBangla} আয়াত`
      );
      const opts = deterministicShuffle([correct, ...distractors], qSeed + 11);
      questions.push({
        id: `q-${surah.number}-ayah-${i}`,
        surahNumber: surah.number,
        category: 'ayahCount',
        categoryLabel: 'আয়াত সংখ্যা',
        prompt: `${surah.nameBangla}-এর মোট আয়াত সংখ্যা কত?`,
        options: opts,
        correctIndex: opts.indexOf(correct),
        explanation: `${surah.nameBangla}-তে মোট ${surah.ayahCountBangla}টি আয়াত রয়েছে (মুসহাফ ক্রম ${surah.banglaNumber})।`,
      });
      continue;
    }

    if (cat === 'revelationOrder') {
      const correct = `নাযিল ক্রম ${toBanglaDigits(surah.revelationOrder)}`;
      const distractors = pickDistractors(
        allSurahs,
        surah,
        3,
        qSeed,
        (s) => `নাযিল ক্রম ${toBanglaDigits(s.revelationOrder)}`
      );
      const opts = deterministicShuffle([correct, ...distractors], qSeed + 13);
      questions.push({
        id: `q-${surah.number}-rev-${i}`,
        surahNumber: surah.number,
        category: 'revelationOrder',
        categoryLabel: 'তারতীব বিন-নুযুল',
        prompt: `তারতীব বিন-নুযুল অনুযায়ী ${surah.nameBangla} কততম নাযিলকৃত সূরা?`,
        options: opts,
        correctIndex: opts.indexOf(correct),
        explanation: surah.revelationOrderText,
      });
      continue;
    }

    if (cat === 'nameOrigin') {
      const correct = surah.nameBangla;
      const clueRaw = surah.nameOrigin.replaceAll(surah.shortName, '_____');
      const distractors = pickDistractors(
        allSurahs,
        surah,
        3,
        qSeed,
        (s) => s.nameBangla
      );
      const opts = deterministicShuffle([correct, ...distractors], qSeed + 17);
      questions.push({
        id: `q-${surah.number}-name-${i}`,
        surahNumber: surah.number,
        category: 'nameOrigin',
        categoryLabel: 'নামের রহস্য',
        prompt: `কোন সূরার নামের রহস্য এটি? — “${shortenText(clueRaw, 150)}”`,
        options: opts,
        correctIndex: opts.indexOf(correct),
        explanation: surah.nameOrigin,
      });
      continue;
    }

    // Default: centralTheme -> identify Surah name
    const correct = surah.nameBangla;
    const themeText = surah.centralTheme ?? surah.majorThemes[0] ?? '';
    const distractors = pickDistractors(
      allSurahs,
      surah,
      3,
      qSeed,
      (s) => s.nameBangla
    );
    const opts = deterministicShuffle([correct, ...distractors], qSeed + 19);
    questions.push({
      id: `q-${surah.number}-theme-${i}`,
      surahNumber: surah.number,
      category: 'centralTheme',
      categoryLabel: 'সেন্ট্রাল থিম',
      prompt: `নিচের সেন্ট্রাল থিমটি কোন সূরার? — “${shortenText(themeText, 130)}”`,
      options: opts,
      correctIndex: opts.indexOf(correct),
      explanation: `${surah.nameBangla} (${surah.period}, ${surah.ayahCountBangla} আয়াত) — ${themeText}`,
    });
  }

  return questions;
}

export function buildFlashcardDeck(
  allSurahs: readonly SurahEntry[],
  options: {
    periodFilter: 'all' | RevelationPeriod;
    deckMode: 'all' | 'due';
    progress: FlashcardProgressState;
    shuffled?: boolean;
    seed?: number;
  }
): SurahEntry[] {
  const knownSet = new Set(options.progress.knownNumbers);
  let deck =
    options.periodFilter === 'all'
      ? [...allSurahs]
      : allSurahs.filter((s) => s.period === options.periodFilter);

  if (options.deckMode === 'due') {
    const due = deck.filter((s) => !knownSet.has(s.number));
    deck = due;
  }

  if (options.shuffled) {
    return deterministicShuffle(deck, options.seed ?? 42);
  }
  return deck.sort((a, b) => a.number - b.number);
}
