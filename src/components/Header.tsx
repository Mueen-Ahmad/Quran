import { BookOpen, Menu, Search, Sparkles } from 'lucide-react';
import type { AppTheme, AppView } from '../types/surah';

interface HeaderProps {
  activeView: AppView;
  theme: AppTheme;
  onSelectView: (view: AppView) => void;
  onToggleTheme: () => void;
  onOpenBookInfo: () => void;
  onTriggerSearch: () => void;
  onOpenMobileDrawer: () => void;
}

export function Header({
  activeView,
  theme,
  onSelectView,
  onToggleTheme,
  onOpenBookInfo,
  onTriggerSearch,
  onOpenMobileDrawer,
}: HeaderProps) {
  const navItems: { id: AppView; label: string }[] = [
    { id: 'study', label: 'সূরা পাঠ' },
    { id: 'flowPath', label: 'গতিপথ ও ওভারভিউ' },
    { id: 'query', label: 'Query' },
    { id: 'progress', label: 'অধ্যয়ন মানচিত্র' },
    { id: 'journal', label: 'আমার ভাবনা' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E0D5] bg-[#F8F6F0]/95 backdrop-blur-sm transition-colors duration-300 modern:border-b-[2.5px] modern:border-[#6D4523] modern:bg-[#FFF9EA]/95 modern:shadow-[0_4px_0_rgba(109,69,35,0.14)]">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 md:gap-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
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
            className="font-serif-bn text-base font-bold tracking-tight text-[#14533C] whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] sm:text-xl modern:text-[#3A220F] modern:hover:text-[#276E32]"
          >
            এক নজরে কুরআন
          </button>
        </div>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden lg:flex items-center gap-4 xl:gap-5"
        >
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] modern:hover:-translate-y-0.5 ${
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
          <button
            type="button"
            onClick={onOpenBookInfo}
            className="py-1.5 text-sm font-medium text-[#5C5850] whitespace-nowrap shrink-0 transition-all duration-200 hover:text-[#1C1B18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] modern:text-[#5A422B] modern:hover:-translate-y-0.5 modern:hover:text-[#235F2D]"
          >
            বই পরিচিতি
          </button>
        </nav>

        {/* Zone 3: Theme Switcher + Primary Search Action */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <div
            role="group"
            aria-label="থিম পরিবর্তন"
            className="inline-flex h-9 items-center rounded-lg border border-[#E5E0D5] bg-[#EDE8DD]/70 p-0.5 transition-all duration-200 sm:h-10 modern:rounded-xl modern:border-2 modern:border-[#6D4523] modern:bg-[#EAD7B1] modern:p-0.5 modern:shadow-[0_2px_0_#543318]"
          >
            <button
              type="button"
              onClick={() => theme !== 'classic' && onToggleTheme()}
              aria-pressed={theme === 'classic'}
              title="Classic View"
              className={`inline-flex h-full items-center gap-1.5 rounded-md px-2 text-[11px] font-medium whitespace-nowrap transition-all duration-200 sm:px-2.5 sm:text-xs modern:rounded-[9px] ${
                theme === 'classic'
                  ? 'bg-white text-[#14533C] font-semibold shadow-xs'
                  : 'text-[#5C5850] hover:text-[#1C1B18] modern:text-[#4B311A] modern:hover:bg-[#FFF8E7]/70'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Classic</span>
              <span className="hidden sm:inline">Classic View</span>
            </button>

            <button
              type="button"
              onClick={() => theme !== 'modern' && onToggleTheme()}
              aria-pressed={theme === 'modern'}
              title="Modern View"
              className={`inline-flex h-full items-center gap-1.5 rounded-md px-2 text-[11px] font-medium whitespace-nowrap transition-all duration-200 sm:px-2.5 sm:text-xs modern:rounded-[9px] ${
                theme === 'modern'
                  ? 'bg-gradient-to-b from-[#3B8D46] to-[#276E32] text-white font-semibold border border-[#17451F] shadow-[0_2px_0_#17451F]'
                  : 'text-[#5C5850] hover:text-[#14533C]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Modern</span>
              <span className="hidden sm:inline">Modern View</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onTriggerSearch}
            aria-label="সূরা খুঁজুন"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#14533C] px-2.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#0F402E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] sm:h-10 sm:gap-2 sm:px-4 sm:text-sm modern-push-amber modern:rounded-xl modern:font-bold"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">সূরা খুঁজুন</span>
          </button>
        </div>
      </div>
    </header>
  );
}
