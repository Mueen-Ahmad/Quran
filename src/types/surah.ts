export type RevelationPeriod = 'মাক্কি' | 'মাদানি';

export type StudyLens =
  | 'all'
  | 'overview'
  | 'context'
  | 'segments'
  | 'flow'
  | 'reflections';

export type AppView =
  | 'study'
  | 'flowPath'
  | 'research'
  | 'practice'
  | 'query'
  | 'progress'
  | 'journal';

export type FlowPathOrder = 'nuzul' | 'mushaf';

export type AppTheme = 'classic' | 'modern';

export type ColorMode = 'light' | 'dark';

export type FontSizeLevel = 'sm' | 'md' | 'lg' | 'xl';

export type ResearchTab = 'compare' | 'themes';

export type PracticeTab = 'quiz' | 'flashcards' | 'streak';

export interface StreakState {
  dailyGoal: number;
  activityByDate: Record<string, number>;
  bestStreak: number;
}

export interface QuizStatsState {
  totalCompleted: number;
  bestPercentage: number;
  lastScoreText?: string;
}

export interface FlashcardProgressState {
  knownNumbers: number[];
  reviewNumbers: number[];
}

export type QuerySortBy = 'mushaf' | 'revelation' | 'ayahCount';

export type QueryPreset =
  | 'overview'
  | 'themesAndLinks'
  | 'contextAndVirtues'
  | 'flowAndReflections'
  | 'allTopics'
  | 'singleTopic';

export type QueryTopicId =
  | 'mushafPosition'
  | 'revelationOrder'
  | 'period'
  | 'ayahCount'
  | 'revelationStage'
  | 'revelationOrderText'
  | 'mushafOrderText'
  | 'nameOrigin'
  | 'majorThemes'
  | 'centralTheme'
  | 'startEndConnection'
  | 'otherSurahConnection'
  | 'shaneNuzul'
  | 'segments'
  | 'fazilat'
  | 'causeAndEffect'
  | 'gotipoth'
  | 'overviewRows'
  | 'caseStudy'
  | 'reflections';

export interface SurahSegment {
  title: string;
  description: string;
}

export interface SurahFazilatItem {
  text: string;
  source?: string;
}

export interface SurahGotipothStep {
  step: number;
  title: string;
  description: string;
}

export interface SurahOverviewRow {
  ayahRange: string;
  summary: string;
}

export interface SurahReflection {
  text: string;
  source: string;
}

export interface SurahEntry {
  number: number;
  banglaNumber: string;
  shortName: string;
  nameBangla: string;
  nameArabic: string;
  revelationOrder: number;
  revelationOrderText: string;
  mushafOrderText: string;
  period: RevelationPeriod;
  revelationStage: string;
  ayahCount: number;
  ayahCountBangla: string;
  bookPageStart: number;
  nameOrigin: string;
  majorThemes: string[];
  startEndConnection: string;
  otherSurahConnection: {
    connectedSurahName: string;
    connectedSurahNumber?: number;
    text: string;
  };
  shaneNuzul: {
    text: string;
    source?: string;
  };
  segments?: SurahSegment[];
  fazilat?: SurahFazilatItem[];
  causeAndEffect?: {
    cause: string;
    effect: string;
  };
  centralTheme?: string;
  gotipoth?: SurahGotipothStep[];
  overviewRows?: SurahOverviewRow[];
  caseStudy: {
    text: string;
    source?: string;
  };
  reflections: SurahReflection[];
}
