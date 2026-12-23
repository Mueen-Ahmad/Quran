import { BookOpen, Check, Moon, Search, Sparkles, Sun, X } from 'lucide-react';
import type { RefObject } from 'react';
import type {
  AppTheme,
  AppView,
  ColorMode,
  FontSizeLevel,
  RevelationPeriod,
  SurahEntry,
} from '../types/surah';
import { FONT_SIZE_LABELS, FONT_SIZE_ORDER } from '../utils/readingPrefsHelpers';
import { toBanglaDigits } from '../utils/studyHelpers';

interface SurahSidebarProps {
  surahs: SurahEntry[];
  totalSurahCount: number;
  selectedNumber: number;
  studiedNumbers: number[];
  searchQuery: string;
  periodFilter: 'all' | RevelationPeriod;
  onSearchChange: (q: string) => void;
  onPeriodFilterChange: (filter: 'all' | RevelationPeriod) => void;
  onSelectSurah: (surahNumber: number) => void;
  searchInputRef?: RefObject<HTMLInputElement | null>;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  showDesktopRail?: boolean;
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onOpenBookInfo: () => void;
  theme?: AppTheme;
  colorMode?: ColorMode;
  fontSize?: FontSizeLevel;
  onToggleTheme?: () => void;
  onToggleColorMode?: () => void;
  onChangeFontSize?: (direction: 'inc' | 'dec') => void;
}

export function SurahSidebar({
  surahs,
  totalSurahCount,
  selectedNumber,
  studiedNumbers,
  searchQuery,
  periodFilter,
  onSearchChange,
  onPeriodFilterChange,
  onSelectSurah,
  searchInputRef,
  isMobileOpen,
  onCloseMobile,
  showDesktopRail = true,
  activeView,
  onSelectView,
  onOpenBookInfo,
  theme = 'classic',
  colorMode = 'light',
  fontSize = 'md',
  onToggleTheme,
  onToggleColorMode,
  onChangeFontSize,
}: SurahSidebarProps) {
  const isMinFont = fontSize === FONT_SIZE_ORDER[0];
  const isMaxFont = fontSize === FONT_SIZE_ORDER[FONT_SIZE_ORDER.length - 1];
  const studiedSet = new Set(studiedNumbers);
  const completedCount = studiedNumbers.filter((n) => n >= 1 && n <= 114).length;

  const filterTabs: { id: 'all' | RevelationPeriod; label: string }[] = [
    { id: 'all', label: 'সব' },
    { id: 'মাক্কি', label: 'মাক্কি' },
    { id: 'মাদানি', label: 'মাদানি' },
  ];

  const listContent = (
    <div className="flex h-full flex-col bg-[#FBF9F4] transition-colors duration-300 modern:bg-[#F9F0D8]">
      <div className="border-b border-[#E5E0D5] p-4 modern:border-b-[2.5px] modern:border-[#6D4523]/30 modern:bg-[#F4E6C3]/75">
        <div className="mb-3 flex items-baseline justify-between gap-2">
          <h2 className="font-serif-bn text-base font-bold text-[#1C1B18] modern:text-[#4A2B13]">
            সূচিপত্র (১–১১৪)
          </h2>
          <span className="tabular-nums-bn text-xs font-medium text-[#5C5850] modern:font-bold modern:text-[#276E32]">
            {toBanglaDigits(completedCount)}/{toBanglaDigits(totalSurahCount)} সম্পন্ন
          </span>
        </div>

        {/* Search Input */}
        <div className="relative">
          <label htmlFor="surah-search-input" className="sr-only">
            সূরার নাম বা নম্বর দিয়ে খুঁজুন
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#736E64] modern:text-[#6D4523]"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            id="surah-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="সূরার নাম বা নম্বর লিখুন..."
            className="h-10 w-full rounded-lg border border-[#D9D3C7] bg-white pl-9 pr-8 text-sm text-[#1C1B18] placeholder:text-[#8A8478] focus:border-[#14533C] focus:outline-none focus:ring-2 focus:ring-[#14533C]/15 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#FFFDF7] modern:shadow-[inset_0_2px_4px_rgba(109,69,35,0.08)] modern:focus:border-[#276E32] modern:focus:ring-[#276E32]/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="অনুসন্ধান মুছুন"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[#736E64] hover:text-[#1C1B18]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Segmented Period Filter */}
        <div
          role="group"
          aria-label="অবতীর্ণের কাল অনুযায়ী ফিল্টার"
          className="mt-3 grid grid-cols-3 gap-1.5 rounded-lg bg-[#EDE8DD] p-1 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#E7D4AB]"
        >
          {filterTabs.map((tab) => {
            const active = periodFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onPeriodFilterChange(tab.id)}
                className={`h-8 rounded-md px-2 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14533C] modern:rounded-lg ${
                  active
                    ? 'bg-white text-[#14533C] font-semibold shadow-xs modern-push-green modern:font-bold'
                    : 'text-[#5C5850] hover:text-[#1C1B18] modern:text-[#4B311A] modern:hover:bg-[#FFF8E7]/70'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Surah List */}
      <div className="surah-scroll flex-1 overflow-y-auto p-2.5 modern:p-3">
        {surahs.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <p className="text-sm font-medium text-[#1C1B18]">
              কোনো সূরা পাওয়া যায়নি
            </p>
            <p className="mt-1 text-xs text-[#5C5850]">
              অনুসন্ধানের শব্দ বা ফিল্টার পরিবর্তন করে দেখুন।
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onPeriodFilterChange('all');
              }}
              className="mt-3 inline-flex h-9 items-center rounded-lg border border-[#D9D3C7] bg-white px-3 text-xs font-medium text-[#14533C] hover:border-[#14533C] modern-push-cream modern:rounded-xl"
            >
              সব ফিল্টার সরান
            </button>
          </div>
        ) : (
          <ul className="space-y-1 modern:space-y-2.5" aria-label="সূরার তালিকা">
            {surahs.map((surah) => {
              const isSelected = surah.number === selectedNumber;
              const isStudied = studiedSet.has(surah.number);
              return (
                <li key={surah.number}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSurah(surah.number);
                      onCloseMobile();
                    }}
                    aria-current={isSelected ? 'page' : undefined}
                    className={`group flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14533C] modern:rounded-2xl modern-bouncy-card ${
                      isSelected
                        ? 'bg-[#14533C] text-white modern-wood-plaque modern:text-[#FFF8E7]'
                        : 'text-[#1C1B18] hover:bg-[#EDE8DD]/70 modern:border-2 modern:border-[#8A5E36]/65 modern:bg-[#FFFDF6] modern:shadow-[0_3px_0_rgba(110,72,37,0.55)] modern:hover:border-[#6D4523] modern:hover:bg-[#FFF8E5]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`tabular-nums-bn flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-semibold transition-colors modern:rounded-lg modern:border ${
                          isSelected
                            ? 'bg-white/15 text-white modern:border-[#FDE68A]/45 modern:bg-[#F59E0B]/25 modern:text-[#FDE68A]'
                            : 'bg-[#EDE8DD] text-[#14533C] modern:border-[#8A5E36]/40 modern:bg-[#F6E8C7] modern:text-[#4A2B13]'
                        }`}
                      >
                        {surah.banglaNumber}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">
                          {surah.nameBangla}
                        </div>
                        <div
                          className={`truncate text-xs ${
                            isSelected
                              ? 'text-white/80 modern:text-[#F5DFB8]'
                              : 'text-[#5C5850] modern:text-[#6B5035]'
                          }`}
                        >
                          {surah.period} · {surah.ayahCountBangla} আয়াত
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={`font-arabic text-base transition-transform duration-200 modern:group-hover:scale-110 ${
                          isSelected
                            ? 'text-white/95 modern:text-[#FDE68A]'
                            : 'text-[#5C5850] modern:text-[#276E32]'
                        }`}
                      >
                        {surah.nameArabic.replace('سُورَةُ ', '')}
                      </span>
                      {isStudied && (
                        <Check
                          className={`h-4 w-4 ${
                            isSelected
                              ? 'text-[#FDE68A]'
                              : 'text-[#14533C] modern:text-[#276E32]'
                          }`}
                          aria-label="অধ্যয়ন সম্পন্ন"
                        />
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );

  const mobileNavItems: { id: AppView; label: string }[] = [
    { id: 'study', label: 'সূরা পাঠ' },
    { id: 'flowPath', label: 'গতিপথ' },
    { id: 'research', label: 'গবেষণা' },
    { id: 'practice', label: 'চর্চা' },
    { id: 'query', label: 'Query' },
    { id: 'progress', label: 'অগ্রগতি' },
    { id: 'journal', label: 'আমার ভাবনা' },
  ];

  return (
    <>
      {/* Desktop persistent left rail */}
      {showDesktopRail && (
        <aside
          aria-label="সূরা সূচিপত্র"
          className="hidden lg:block lg:w-80 lg:shrink-0 lg:border-r lg:border-[#E5E0D5] modern:lg:border-r-[2.5px] modern:lg:border-[#6D4523]"
        >
          <div className="sticky top-14 h-[calc(100vh-3.5rem)]">
            {listContent}
          </div>
        </aside>
      )}

      {/* Mobile slide-over drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="নেভিগেশন ও সূরা তালিকা"
        >
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col border-r border-[#E5E0D5] bg-[#FBF9F4] shadow-xl modern:border-r-[2.5px] modern:border-[#6D4523] modern:bg-[#F9F0D8]">
            <div className="flex items-center justify-between border-b border-[#E5E0D5] px-4 py-3 modern:border-b-2 modern:border-[#6D4523]/30 modern:bg-[#F4E6C3]">
              <span className="font-serif-bn text-sm font-bold text-[#14533C] modern:text-[#4A2B13]">
                এক নজরে কুরআন
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="তালিকা বন্ধ করুন"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#5C5850] hover:bg-[#EDE8DD] hover:text-[#1C1B18] modern-push-cream modern:rounded-xl"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Mobile & Tablet View Switcher inside drawer */}
            <nav
              aria-label="মোবাইল বিভাগসমূহ"
              className="grid grid-cols-2 gap-1.5 border-b border-[#E5E0D5] bg-[#F8F6F0] p-3 lg:hidden modern:border-b-2 modern:border-[#6D4523]/25 modern:bg-[#F5E9CC]"
            >
              {mobileNavItems.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectView(item.id);
                      onCloseMobile();
                    }}
                    className={`h-9 rounded-lg px-2.5 text-xs font-medium transition-all modern:rounded-xl ${
                      isActive
                        ? 'bg-[#14533C] text-white font-semibold modern-push-green'
                        : 'border border-[#E5E0D5] bg-white text-[#1C1B18] hover:border-[#14533C]/40 modern-push-cream'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  onCloseMobile();
                  onOpenBookInfo();
                }}
                className="h-9 rounded-lg border border-[#E5E0D5] bg-white px-2.5 text-xs font-medium text-[#1C1B18] transition-colors hover:border-[#14533C]/40 modern-push-cream modern:rounded-xl"
              >
                বই পরিচিতি
              </button>
            </nav>

            {/* Mobile Reading Controls */}
            {(onToggleTheme || onToggleColorMode || onChangeFontSize) && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E0D5] bg-[#F8F6F0] px-3 py-2.5 lg:hidden modern:border-b-2 modern:border-[#6D4523]/20 modern:bg-[#F5E9CC]/70">
                {onChangeFontSize && (
                  <div className="inline-flex h-8 items-center rounded-lg border border-[#D9D3C7] bg-white p-0.5">
                    <button
                      type="button"
                      onClick={() => onChangeFontSize('dec')}
                      disabled={isMinFont}
                      aria-label="ফন্ট ছোট করুন"
                      className="h-full w-7 rounded text-xs font-bold text-[#1C1B18] disabled:opacity-35"
                    >
                      অ-
                    </button>
                    <span className="px-1.5 text-[11px] font-medium text-[#5C5850]">
                      {FONT_SIZE_LABELS[fontSize]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeFontSize('inc')}
                      disabled={isMaxFont}
                      aria-label="ফন্ট বড় করুন"
                      className="h-full w-7 rounded text-xs font-bold text-[#1C1B18] disabled:opacity-35"
                    >
                      অ+
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-1.5">
                  {onToggleColorMode && (
                    <button
                      type="button"
                      onClick={onToggleColorMode}
                      aria-label={
                        colorMode === 'dark'
                          ? 'লাইট মোড চালু করুন'
                          : 'ডার্ক মোড চালু করুন'
                      }
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#D9D3C7] bg-white px-2.5 text-[11px] font-semibold text-[#1C1B18]"
                    >
                      {colorMode === 'dark' ? (
                        <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      ) : (
                        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{colorMode === 'dark' ? 'লাইট' : 'ডার্ক'}</span>
                    </button>
                  )}

                  {onToggleTheme && (
                    <button
                      type="button"
                      onClick={onToggleTheme}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#D9D3C7] bg-white px-2.5 text-[11px] font-semibold text-[#14533C]"
                    >
                      {theme === 'classic' ? (
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{theme === 'classic' ? 'Modern' : 'Classic'}</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="min-h-0 flex-1">{listContent}</div>
          </div>
        </div>
      )}
    </>
  );
}
