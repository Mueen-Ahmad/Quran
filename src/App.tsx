import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BookInfoModal } from './components/BookInfoModal';
import { FlowPathView } from './components/FlowPathView';
import { FullscreenButton } from './components/FullscreenButton';
import { Header } from './components/Header';
import { NotesJournalView } from './components/NotesJournalView';
import { PracticeView } from './components/PracticeView';
import { ProgressMapView } from './components/ProgressMapView';
import { QueryView } from './components/QueryView';
import { ResearchView } from './components/ResearchView';
import { SurahHeaderHero } from './components/SurahHeaderHero';
import { SurahLensTabs } from './components/SurahLensTabs';
import { SurahSidebar } from './components/SurahSidebar';
import { ContextSection } from './components/sections/ContextSection';
import { FlowOverviewSection } from './components/sections/FlowOverviewSection';
import { OverviewSection } from './components/sections/OverviewSection';
import { ReflectionSection } from './components/sections/ReflectionSection';
import { SegmentsSection } from './components/sections/SegmentsSection';
import { BOOK_METADATA, SURAHS } from './data';
import type {
  AppTheme,
  AppView,
  ColorMode,
  FlashcardProgressState,
  FontSizeLevel,
  PracticeTab,
  QuizStatsState,
  ResearchTab,
  RevelationPeriod,
  StreakState,
  StudyLens,
} from './types/surah';
import {
  exitNativeFullscreen,
  getNativeFullscreenElement,
  requestNativeFullscreen,
} from './utils/fullscreenHelpers';
import {
  calculateStreakStats,
  createDefaultStreakState,
  getLocalDateKey,
  normalizeStreakState,
  recordDailyActivity,
} from './utils/practiceHelpers';
import {
  COLOR_MODE_STORAGE_KEY,
  FONT_SIZE_STORAGE_KEY,
  normalizeColorMode,
  normalizeFontSize,
  stepFontSize,
  toggleColorMode,
} from './utils/readingPrefsHelpers';
import { filterSurahs, getAdjacentSurahs } from './utils/studyHelpers';
import {
  THEME_STORAGE_KEY,
  normalizeAppTheme,
  toggleAppTheme,
} from './utils/themeHelpers';

const STORAGE_KEYS = {
  studied: 'ek_nojore_quran_studied_v1',
  bookmarks: 'ek_nojore_quran_bookmarks_v1',
  notes: 'ek_nojore_quran_notes_v1',
  selectedSurah: 'ek_nojore_quran_selected_v1',
  streak: 'ek_nojore_quran_streak_v1',
  quizStats: 'ek_nojore_quran_quiz_stats_v1',
  flashcards: 'ek_nojore_quran_flashcards_v1',
} as const;

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('study');
  const [selectedSurahNumber, setSelectedSurahNumber] = useState<number>(() => {
    const saved = readJsonStorage<number>(STORAGE_KEYS.selectedSurah, 1);
    return SURAHS.some((s) => s.number === saved) ? saved : 1;
  });
  const [activeLens, setActiveLens] = useState<StudyLens>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [periodFilter, setPeriodFilter] = useState<'all' | RevelationPeriod>(
    'all'
  );
  const [studiedNumbers, setStudiedNumbers] = useState<number[]>(() =>
    readJsonStorage<number[]>(STORAGE_KEYS.studied, [])
  );
  const [bookmarkedNumbers, setBookmarkedNumbers] = useState<number[]>(() =>
    readJsonStorage<number[]>(STORAGE_KEYS.bookmarks, [])
  );
  const [notesBySurah, setNotesBySurah] = useState<Record<number, string>>(() =>
    readJsonStorage<Record<number, string>>(STORAGE_KEYS.notes, {})
  );
  const [theme, setTheme] = useState<AppTheme>(() =>
    normalizeAppTheme(readJsonStorage<unknown>(THEME_STORAGE_KEY, 'classic'))
  );
  const [colorMode, setColorMode] = useState<ColorMode>(() =>
    normalizeColorMode(readJsonStorage<unknown>(COLOR_MODE_STORAGE_KEY, 'light'))
  );
  const [fontSize, setFontSize] = useState<FontSizeLevel>(() =>
    normalizeFontSize(readJsonStorage<unknown>(FONT_SIZE_STORAGE_KEY, 'md'))
  );
  const [streakState, setStreakState] = useState<StreakState>(() =>
    normalizeStreakState(
      readJsonStorage<unknown>(STORAGE_KEYS.streak, createDefaultStreakState())
    )
  );
  const [quizStats, setQuizStats] = useState<QuizStatsState>(() =>
    readJsonStorage<QuizStatsState>(STORAGE_KEYS.quizStats, {
      totalCompleted: 0,
      bestPercentage: 0,
    })
  );
  const [flashcardProgress, setFlashcardProgress] =
    useState<FlashcardProgressState>(() =>
      readJsonStorage<FlashcardProgressState>(STORAGE_KEYS.flashcards, {
        knownNumbers: [],
        reviewNumbers: [],
      })
    );
  const [researchInitialTab, setResearchInitialTab] =
    useState<ResearchTab>('compare');
  const [practiceInitialTab, setPracticeInitialTab] =
    useState<PracticeTab>('quiz');
  const [practiceTabKey, setPracticeTabKey] = useState(0);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isBookInfoOpen, setIsBookInfoOpen] = useState(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? Boolean(getNativeFullscreenElement(document))
      : false
  );
  const [isFallbackFullscreen, setIsFallbackFullscreen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const mainScrollRef = useRef<HTMLDivElement | null>(null);
  const rootScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-color-mode', colorMode);
    try {
      window.localStorage.setItem(
        COLOR_MODE_STORAGE_KEY,
        JSON.stringify(colorMode)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [colorMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-size', fontSize);
    try {
      window.localStorage.setItem(
        FONT_SIZE_STORAGE_KEY,
        JSON.stringify(fontSize)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [fontSize]);

  useEffect(() => {
    const syncFullscreen = () => {
      const active = Boolean(getNativeFullscreenElement(document));
      setIsNativeFullscreen(active);
      if (active) {
        setIsFallbackFullscreen(false);
      }
    };

    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);

    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
    };
  }, []);

  useEffect(() => {
    if (!isFallbackFullscreen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsFallbackFullscreen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFallbackFullscreen]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.studied,
        JSON.stringify(studiedNumbers)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [studiedNumbers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.bookmarks,
        JSON.stringify(bookmarkedNumbers)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedNumbers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.notes,
        JSON.stringify(notesBySurah)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [notesBySurah]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.selectedSurah,
        JSON.stringify(selectedSurahNumber)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedSurahNumber]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.streak,
        JSON.stringify(streakState)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [streakState]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.quizStats,
        JSON.stringify(quizStats)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [quizStats]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.flashcards,
        JSON.stringify(flashcardProgress)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [flashcardProgress]);

  const streakSummary = useMemo(
    () => calculateStreakStats(streakState),
    [streakState]
  );

  const filteredSurahs = useMemo(
    () =>
      filterSurahs(SURAHS, {
        query: searchQuery,
        periodFilter,
        studiedNumbers,
      }),
    [searchQuery, periodFilter, studiedNumbers]
  );

  const currentSurah = useMemo(
    () => SURAHS.find((s) => s.number === selectedSurahNumber) ?? SURAHS[0],
    [selectedSurahNumber]
  );

  const { prev: prevSurah, next: nextSurah } = useMemo(
    () => getAdjacentSurahs(SURAHS, currentSurah.number),
    [currentSurah.number]
  );

  const hasSegmentsSection = Boolean(
    (currentSurah.segments && currentSurah.segments.length > 0) ||
      (currentSurah.fazilat && currentSurah.fazilat.length > 0) ||
      currentSurah.causeAndEffect
  );

  const hasFlowSection = Boolean(
    currentSurah.centralTheme ||
      (currentSurah.gotipoth && currentSurah.gotipoth.length > 0) ||
      (currentSurah.overviewRows && currentSurah.overviewRows.length > 0)
  );

  const handleSelectSurah = (surahNumber: number) => {
    setSelectedSurahNumber(surahNumber);
    setActiveView('study');
    const target = SURAHS.find((s) => s.number === surahNumber);
    if (target) {
      const targetHasSeg = Boolean(
        (target.segments && target.segments.length > 0) ||
          (target.fazilat && target.fazilat.length > 0) ||
          target.causeAndEffect
      );
      const targetHasFlow = Boolean(
        target.centralTheme ||
          (target.gotipoth && target.gotipoth.length > 0) ||
          (target.overviewRows && target.overviewRows.length > 0)
      );
      if (activeLens === 'segments' && !targetHasSeg) setActiveLens('all');
      if (activeLens === 'flow' && !targetHasFlow) setActiveLens('all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    rootScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordActivity = (amount = 1) => {
    setStreakState((prev) =>
      recordDailyActivity(prev, getLocalDateKey(), amount)
    );
  };

  const handleUpdateDailyGoal = (goal: number) => {
    const safeGoal = Math.max(1, Math.min(20, Math.round(goal)));
    setStreakState((prev) => ({ ...prev, dailyGoal: safeGoal }));
  };

  const handleCompleteQuiz = (correctCount: number, totalCount: number) => {
    const pct = Math.round((correctCount / Math.max(1, totalCount)) * 100);
    setQuizStats((prev) => ({
      totalCompleted: prev.totalCompleted + 1,
      bestPercentage: Math.max(prev.bestPercentage, pct),
      lastScoreText: `${correctCount}/${totalCount}`,
    }));
    handleRecordActivity(1);
  };

  const handleMarkFlashcard = (
    surahNumber: number,
    status: 'known' | 'review'
  ) => {
    setFlashcardProgress((prev) => {
      if (status === 'known') {
        const alreadyKnown = prev.knownNumbers.includes(surahNumber);
        return {
          knownNumbers: alreadyKnown
            ? prev.knownNumbers
            : [...prev.knownNumbers, surahNumber],
          reviewNumbers: prev.reviewNumbers.filter((n) => n !== surahNumber),
        };
      }
      const alreadyReview = prev.reviewNumbers.includes(surahNumber);
      return {
        knownNumbers: prev.knownNumbers.filter((n) => n !== surahNumber),
        reviewNumbers: alreadyReview
          ? prev.reviewNumbers
          : [...prev.reviewNumbers, surahNumber],
      };
    });
    if (status === 'known') {
      handleRecordActivity(1);
    }
  };

  const handleResetFlashcards = () => {
    setFlashcardProgress({ knownNumbers: [], reviewNumbers: [] });
  };

  const handleOpenStreakView = () => {
    setPracticeInitialTab('streak');
    setPracticeTabKey((k) => k + 1);
    setActiveView('practice');
  };

  const handleToggleStudied = (surahNumber: number) => {
    setStudiedNumbers((prev) => {
      const exists = prev.includes(surahNumber);
      if (!exists) {
        setStreakState((s) =>
          recordDailyActivity(s, getLocalDateKey(), 1)
        );
      }
      return exists
        ? prev.filter((n) => n !== surahNumber)
        : [...prev, surahNumber];
    });
  };

  const handleToggleBookmark = (surahNumber: number) => {
    setBookmarkedNumbers((prev) =>
      prev.includes(surahNumber)
        ? prev.filter((n) => n !== surahNumber)
        : [...prev, surahNumber]
    );
  };

  const handleUpdatePersonalNote = (surahNumber: number, note: string) => {
    setNotesBySurah((prev) => ({
      ...prev,
      [surahNumber]: note,
    }));
  };

  const handleTriggerSearch = () => {
    if (window.innerWidth < 1024) {
      setIsMobileDrawerOpen(true);
      window.setTimeout(() => searchInputRef.current?.focus(), 80);
    } else {
      setActiveView('study');
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    }
  };

  const isFullscreen = isNativeFullscreen || isFallbackFullscreen;

  const handleToggleFullscreen = async () => {
    if (isFullscreen) {
      if (getNativeFullscreenElement(document)) {
        await exitNativeFullscreen(document);
      }
      setIsFallbackFullscreen(false);
      return;
    }

    const enteredNative = await requestNativeFullscreen(document.documentElement);
    if (!enteredNative || !getNativeFullscreenElement(document)) {
      setIsFallbackFullscreen(true);
    }
  };

  const isModern = theme === 'modern';

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootScrollRef}
        data-theme={theme}
        data-color-mode={colorMode}
        data-font-size={fontSize}
        data-fullscreen={isFullscreen ? 'true' : 'false'}
        className={`min-h-screen transition-colors duration-300 ${
          isFallbackFullscreen ? 'fixed inset-0 z-[35] overflow-y-auto' : ''
        } ${
          isModern
            ? 'modern-canvas text-[#16201D]'
            : 'bg-[#F8F6F0] text-[#1C1B18]'
        }`}
      >
        <Header
          activeView={activeView}
          theme={theme}
          colorMode={colorMode}
          fontSize={fontSize}
          currentStreak={streakSummary.currentStreak}
          onSelectView={(view) => {
            if (view === 'research') setResearchInitialTab('compare');
            if (view === 'practice') setPracticeInitialTab('quiz');
            setActiveView(view);
          }}
          onToggleTheme={() => setTheme((prev) => toggleAppTheme(prev))}
          onToggleColorMode={() =>
            setColorMode((prev) => toggleColorMode(prev))
          }
          onChangeFontSize={(dir) =>
            setFontSize((prev) => stepFontSize(prev, dir))
          }
          onOpenBookInfo={() => setIsBookInfoOpen(true)}
          onOpenStreak={handleOpenStreakView}
          onTriggerSearch={handleTriggerSearch}
          onOpenMobileDrawer={() => setIsMobileDrawerOpen(true)}
        />

        <div
          className={activeView === 'study' ? 'mx-auto flex max-w-[1400px]' : ''}
        >
          <SurahSidebar
            surahs={filteredSurahs}
            totalSurahCount={SURAHS.length}
            selectedNumber={currentSurah.number}
            studiedNumbers={studiedNumbers}
            searchQuery={searchQuery}
            periodFilter={periodFilter}
            onSearchChange={setSearchQuery}
            onPeriodFilterChange={setPeriodFilter}
            onSelectSurah={handleSelectSurah}
            searchInputRef={searchInputRef}
            isMobileOpen={isMobileDrawerOpen}
            onCloseMobile={() => setIsMobileDrawerOpen(false)}
            showDesktopRail={activeView === 'study'}
            activeView={activeView}
            onSelectView={(view) => {
              if (view === 'research') setResearchInitialTab('compare');
              if (view === 'practice') setPracticeInitialTab('quiz');
              setActiveView(view);
            }}
            onOpenBookInfo={() => setIsBookInfoOpen(true)}
            theme={theme}
            colorMode={colorMode}
            fontSize={fontSize}
            onToggleTheme={() => setTheme((prev) => toggleAppTheme(prev))}
            onToggleColorMode={() =>
              setColorMode((prev) => toggleColorMode(prev))
            }
            onChangeFontSize={(dir) =>
              setFontSize((prev) => stepFontSize(prev, dir))
            }
          />

          {activeView === 'study' && (
            <main ref={mainScrollRef} className="min-w-0 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={isModern ? `surah-${currentSurah.number}` : 'classic-surah'}
                  initial={isModern ? { opacity: 0, y: 8 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={isModern ? { opacity: 0, y: -6 } : undefined}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SurahHeaderHero
                    surah={currentSurah}
                    isStudied={studiedNumbers.includes(currentSurah.number)}
                    isBookmarked={bookmarkedNumbers.includes(currentSurah.number)}
                    prevSurah={prevSurah}
                    nextSurah={nextSurah}
                    onToggleStudied={handleToggleStudied}
                    onToggleBookmark={handleToggleBookmark}
                    onSelectSurah={handleSelectSurah}
                  />

                  <SurahLensTabs
                    activeLens={activeLens}
                    onSelectLens={setActiveLens}
                    hasSegmentsSection={hasSegmentsSection}
                    hasFlowSection={hasFlowSection}
                  />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isModern ? `lens-${currentSurah.number}-${activeLens}` : 'classic-lens'}
                      initial={isModern ? { opacity: 0, y: 6 } : false}
                      animate={{ opacity: 1, y: 0 }}
                      exit={isModern ? { opacity: 0 } : undefined}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="mx-auto max-w-4xl space-y-12 px-5 py-8 sm:px-8 sm:py-10"
                    >
                      {(activeLens === 'all' || activeLens === 'overview') && (
                        <OverviewSection surah={currentSurah} />
                      )}

                      {(activeLens === 'all' || activeLens === 'context') && (
                        <ContextSection
                          surah={currentSurah}
                          onSelectSurah={handleSelectSurah}
                        />
                      )}

                      {(activeLens === 'all' || activeLens === 'segments') &&
                        hasSegmentsSection && (
                          <SegmentsSection surah={currentSurah} />
                        )}

                      {(activeLens === 'all' || activeLens === 'flow') &&
                        hasFlowSection && (
                          <FlowOverviewSection surah={currentSurah} />
                        )}

                      {(activeLens === 'all' || activeLens === 'reflections') && (
                        <ReflectionSection
                          surah={currentSurah}
                          personalNote={notesBySurah[currentSurah.number] ?? ''}
                          onUpdatePersonalNote={handleUpdatePersonalNote}
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>

              {/* Quiet Editorial Footer */}
              <footer className="border-t border-[#E5E0D5] bg-[#FBF9F4] px-5 py-6 sm:px-8 modern:border-t-[2.5px] modern:border-[#6D4523] modern:bg-[#FFF9EA]/90">
                <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 text-xs text-[#5C5850] modern:font-medium modern:text-[#5C442B]">
                  <span>
                    {BOOK_METADATA.title} · {BOOK_METADATA.author} ({BOOK_METADATA.publisher})
                  </span>
                  <span>{BOOK_METADATA.coveredRange}</span>
                </div>
              </footer>
            </main>
          )}
        </div>

        <AnimatePresence mode="wait">
          {activeView === 'flowPath' && (
            <motion.div
              key="view-flowPath"
              initial={isModern ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={isModern ? { opacity: 0 } : undefined}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <FlowPathView surahs={SURAHS} onOpenSurah={handleSelectSurah} />
            </motion.div>
          )}

          {activeView === 'research' && (
            <motion.div
              key="view-research"
              initial={isModern ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={isModern ? { opacity: 0 } : undefined}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <ResearchView
                surahs={SURAHS}
                initialTab={researchInitialTab}
                onOpenSurah={handleSelectSurah}
              />
            </motion.div>
          )}

          {activeView === 'practice' && (
            <motion.div
              key={`view-practice-${practiceTabKey}`}
              initial={isModern ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={isModern ? { opacity: 0 } : undefined}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <PracticeView
                surahs={SURAHS}
                studiedNumbers={studiedNumbers}
                streakState={streakState}
                quizStats={quizStats}
                flashcardProgress={flashcardProgress}
                initialTab={practiceInitialTab}
                onRecordActivity={handleRecordActivity}
                onUpdateDailyGoal={handleUpdateDailyGoal}
                onCompleteQuiz={handleCompleteQuiz}
                onMarkFlashcard={handleMarkFlashcard}
                onResetFlashcards={handleResetFlashcards}
                onOpenSurah={handleSelectSurah}
              />
            </motion.div>
          )}

          {activeView === 'query' && (
            <motion.div
              key="view-query"
              initial={isModern ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={isModern ? { opacity: 0 } : undefined}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <QueryView surahs={SURAHS} onOpenSurah={handleSelectSurah} />
            </motion.div>
          )}

          {activeView === 'progress' && (
            <motion.div
              key="view-progress"
              initial={isModern ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={isModern ? { opacity: 0 } : undefined}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProgressMapView
                surahs={SURAHS}
                studiedNumbers={studiedNumbers}
                streakSummary={streakSummary}
                onOpenStreak={handleOpenStreakView}
                onToggleStudied={handleToggleStudied}
                onOpenSurah={handleSelectSurah}
              />
            </motion.div>
          )}

          {activeView === 'journal' && (
            <motion.div
              key="view-journal"
              initial={isModern ? { opacity: 0, y: 8 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={isModern ? { opacity: 0 } : undefined}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <NotesJournalView
                surahs={SURAHS}
                notesBySurah={notesBySurah}
                bookmarkedNumbers={bookmarkedNumbers}
                studiedNumbers={studiedNumbers}
                onUpdatePersonalNote={handleUpdatePersonalNote}
                onToggleBookmark={handleToggleBookmark}
                onOpenSurah={handleSelectSurah}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <BookInfoModal
          isOpen={isBookInfoOpen}
          onClose={() => setIsBookInfoOpen(false)}
        />

        <FullscreenButton
          isFullscreen={isFullscreen}
          onToggle={handleToggleFullscreen}
          hidden={isMobileDrawerOpen || isBookInfoOpen}
        />
      </div>
    </MotionConfig>
  );
}
