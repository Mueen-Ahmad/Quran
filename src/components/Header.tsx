import {
  BookOpen,
  Flame,
  Info,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import type {
  AppTheme,
  AppView,
  ColorMode,
  FontSizeLevel,
} from '../types/surah';
import { FONT_SIZE_LABELS, FONT_SIZE_ORDER } from '../utils/readingPrefsHelpers';
import { toBanglaDigits } from '../utils/studyHelpers';

interface HeaderProps {
  activeView: AppView;
  theme: AppTheme;
  colorMode: ColorMode;
  fontSize: FontSizeLevel;
  currentStreak?: number;
  onSelectView: (view: AppView) => void;
  onToggleTheme: () => void;
  onToggleColorMode: () => void;
  onChangeFontSize: (direction: 'inc' | 'dec') => void;
  onOpenBookInfo: () => void;
  onOpenStreak?: () => void;
  onTriggerSearch: () => void;
  onOpenMobileDrawer: () => void;
}

export function Header({
  activeView,
  theme,
  colorMode,
  fontSize,
  currentStreak = 0,
  onSelectView,
  onToggleTheme,
  onToggleColorMode,
  onChangeFontSize,
  onOpenBookInfo,
  onOpenStreak,
  onTriggerSearch,
  onOpenMobileDrawer,
}: HeaderProps) {
  const navItems: { id: AppView; label: string }[] = [
    { id: 'study', label: 'সূরা পাঠ' },
    { id: 'flowPath', label: 'গতিপথ' },
    { id: 'research', label: 'গবেষণা' },
    { id: 'practice', label: 'চর্চা' },
    { id: 'query', label: 'Query' },
    { id: 'progress', label: 'অগ্রগতি' },
    { id: 'journal', label: 'আমার ভাবনা' },
  ];

  const isMinFont = fontSize === FONT_SIZE_ORDER[0];
  const isMaxFont = fontSize === FONT_SIZE_ORDER[FONT_SIZE_ORDER.length - 1];
  const isDark = colorMode === 'dark';

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E0D5] bg-[#F8F6F0]/95 backdrop-blur-sm transition-colors duration-300 modern:border-b-[2.5px] modern:border-[#6D4523] modern:bg-[#FFF9EA]/95 modern:shadow-[0_4px_0_rgba(109,69,35,0.14)]">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-5 lg:gap-4 lg:px-6 xl:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenMobileDrawer}
            aria-label="মেনু ও সূরা তালিকা খুলুন"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E0D5] bg-white text-[#1C1B18] transition-all duration-200 hover:border-[#14533C]/40 hover:text-[#14533C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] sm:h-10 sm:w-10 modern-push-cream modern:rounded-xl lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onSelectView('study')}
            className="font-serif-bn text-base font-bold tracking-tight text-[#14533C] whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] sm:text-lg xl:text-xl modern:text-[#3A220F] modern:hover:text-[#276E32]"
          >
            এক নজরে কুরআন
          </button>
        </div>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] xl:text-sm modern:hover:-translate-y-0.5 ${
                  isActive
                    ? 'text-[#14533C] font-semibold modern:text-[#235F2D] modern:font-bold'
                    : 'text-[#5C5850] hover:text-[#1C1B18] modern:text-[#5A422B] modern:hover:text-[#235F2D]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#14533C] modern:h-[3px] modern:rounded-full modern:bg-[#2F7D3B]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Reading Controls, Theme Switcher & Search */}
        <div className="flex items-center gap-1.5 shrink-0 sm:gap-2">
          {/* Streak pill (only when streak > 0 and on md+) */}
          {currentStreak > 0 && onOpenStreak && (
            <button
              type="button"
              onClick={onOpenStreak}
              title={`বর্তমান স্ট্রিক: ${toBanglaDigits(currentStreak)} দিন`}
              aria-label={`বর্তমান স্ট্রিক ${toBanglaDigits(currentStreak)} দিন`}
              className="hidden sm:inline-flex h-9 items-center gap-1 rounded-lg border border-[#9A5B13]/30 bg-[#9A5B13]/10 px-2 text-xs font-bold text-[#9A5B13] whitespace-nowrap shrink-0 transition-colors hover:bg-[#9A5B13]/15"
            >
              <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="tabular-nums-bn">{toBanglaDigits(currentStreak)}</span>
            </button>
          )}

          {/* Font Size Stepper (desktop/tablet; also available in mobile drawer) */}
          <div
            role="group"
            aria-label={`ফন্ট সাইজ (${FONT_SIZE_LABELS[fontSize]})`}
            title={`ফন্ট সাইজ: ${FONT_SIZE_LABELS[fontSize]}`}
            className="hidden sm:inline-flex h-9 items-center rounded-lg border border-[#E5E0D5] bg-white p-0.5 shrink-0 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#FFFDF7]"
          >
            <button
              type="button"
              onClick={() => onChangeFontSize('dec')}
              disabled={isMinFont}
              aria-label="ফন্ট ছোট করুন"
              className="inline-flex h-full w-7 items-center justify-center rounded-md text-xs font-bold text-[#1C1B18] transition-colors hover:bg-[#EDE8DD] disabled:opacity-35 disabled:cursor-not-allowed"
            >
              অ-
            </button>
            <span className="hidden 2xl:inline px-1 text-[11px] font-medium text-[#5C5850] whitespace-nowrap">
              {FONT_SIZE_LABELS[fontSize]}
            </span>
            <button
              type="button"
              onClick={() => onChangeFontSize('inc')}
              disabled={isMaxFont}
              aria-label="ফন্ট বড় করুন"
              className="inline-flex h-full w-7 items-center justify-center rounded-md text-xs font-bold text-[#1C1B18] transition-colors hover:bg-[#EDE8DD] disabled:opacity-35 disabled:cursor-not-allowed"
            >
              অ+
            </button>
          </div>

          {/* Dark / Light Reading Mode Toggle */}
          <button
            type="button"
            onClick={onToggleColorMode}
            aria-pressed={isDark}
            aria-label={isDark ? 'লাইট রিডিং মোড চালু করুন' : 'ডার্ক রিডিং মোড চালু করুন'}
            title={isDark ? 'লাইট মোড' : 'ডার্ক রিডিং মোড'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E0D5] bg-white text-[#1C1B18] shrink-0 transition-all duration-200 hover:border-[#14533C]/50 hover:text-[#14533C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#FFFDF7]"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Classic / Modern Theme Switcher (desktop/tablet; also in mobile drawer) */}
          <div
            role="group"
            aria-label="থিম পরিবর্তন"
            className="hidden sm:inline-flex h-9 items-center rounded-lg border border-[#E5E0D5] bg-[#EDE8DD]/70 p-0.5 shrink-0 transition-all duration-200 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#EAD7B1] modern:p-0.5 modern:shadow-[0_2px_0_#543318]"
          >
            <button
              type="button"
              onClick={() => theme !== 'classic' && onToggleTheme()}
              aria-pressed={theme === 'classic'}
              title="Classic View"
              className={`inline-flex h-full items-center gap-1 rounded-md px-2 text-[11px] font-medium whitespace-nowrap transition-all duration-200 xl:px-2.5 xl:text-xs modern:rounded-[9px] ${
                theme === 'classic'
                  ? 'bg-white text-[#14533C] font-semibold shadow-xs'
                  : 'text-[#5C5850] hover:text-[#1C1B18] modern:text-[#4B311A] modern:hover:bg-[#FFF8E7]/70'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">Classic</span>
            </button>

            <button
              type="button"
              onClick={() => theme !== 'modern' && onToggleTheme()}
              aria-pressed={theme === 'modern'}
              title="Modern View"
              className={`inline-flex h-full items-center gap-1 rounded-md px-2 text-[11px] font-medium whitespace-nowrap transition-all duration-200 xl:px-2.5 xl:text-xs modern:rounded-[9px] ${
                theme === 'modern'
                  ? 'bg-gradient-to-b from-[#3B8D46] to-[#276E32] text-white font-semibold border border-[#17451F] shadow-[0_2px_0_#17451F]'
                  : 'text-[#5C5850] hover:text-[#14533C]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">Modern</span>
            </button>
          </div>

          {/* Book Info Icon (desktop) */}
          <button
            type="button"
            onClick={onOpenBookInfo}
            aria-label="বই পরিচিতি"
            title="বই পরিচিতি"
            className="hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E0D5] bg-white text-[#5C5850] shrink-0 transition-all duration-200 hover:border-[#14533C]/50 hover:text-[#14533C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#FFFDF7]"
          >
            <Info className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Search Button */}
          <button
            type="button"
            onClick={onTriggerSearch}
            aria-label="সূরা খুঁজুন"
            title="সূরা খুঁজুন"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#14533C] px-2.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#0F402E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] xl:px-3.5 xl:text-sm modern-push-amber modern:rounded-xl modern:font-bold"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden xl:inline">খুঁজুন</span>
          </button>
        </div>
      </div>
    </header>
  );
}
