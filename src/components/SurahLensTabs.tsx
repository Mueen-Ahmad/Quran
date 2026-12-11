import type { StudyLens } from '../types/surah';

interface SurahLensTabsProps {
  activeLens: StudyLens;
  onSelectLens: (lens: StudyLens) => void;
  hasSegmentsSection: boolean;
  hasFlowSection: boolean;
}

export function SurahLensTabs({
  activeLens,
  onSelectLens,
  hasSegmentsSection,
  hasFlowSection,
}: SurahLensTabsProps) {
  const tabs: { id: StudyLens; label: string; visible: boolean }[] = [
    { id: 'all', label: 'সম্পূর্ণ পাঠ', visible: true },
    { id: 'overview', label: '১. এক নজরে', visible: true },
    { id: 'context', label: '২. সম্পর্ক ও শানে নুযুল', visible: true },
    {
      id: 'segments',
      label: '৩. সেগমেন্ট ও ফজিলত',
      visible: hasSegmentsSection,
    },
    { id: 'flow', label: '৪. গতিপথ ও আয়াত', visible: hasFlowSection },
    { id: 'reflections', label: '৫. কেইস-স্টাডি ও তাদাব্বুর', visible: true },
  ];

  return (
    <div className="border-b border-[#E5E0D5] bg-[#FBF9F4] px-4 transition-colors duration-300 sm:px-8 modern:mt-5 modern:border-b-0 modern:bg-transparent">
      <div
        role="tablist"
        aria-label="সূরা অধ্যয়নের বিভাগসমূহ"
        className="mx-auto flex max-w-4xl flex-wrap items-center gap-1.5 py-2.5 modern:gap-2.5 modern:py-1"
      >
        {tabs
          .filter((t) => t.visible)
          .map((tab) => {
            const isActive = activeLens === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectLens(tab.id)}
                className={`h-8 rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14533C] sm:h-9 sm:px-3.5 sm:text-sm modern:rounded-xl ${
                  isActive
                    ? 'bg-[#14533C] text-white font-semibold modern-push-green modern:font-bold'
                    : 'text-[#5C5850] hover:bg-[#EDE8DD] hover:text-[#1C1B18] modern-push-cream'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
      </div>
    </div>
  );
}
