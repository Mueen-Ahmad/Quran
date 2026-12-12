import { Maximize2, Minimize2 } from 'lucide-react';

interface FullscreenButtonProps {
  isFullscreen: boolean;
  onToggle: () => void;
  hidden?: boolean;
}

export function FullscreenButton({
  isFullscreen,
  onToggle,
  hidden = false,
}: FullscreenButtonProps) {
  if (hidden) return null;

  const label = isFullscreen
    ? 'পূর্ণ স্ক্রিন বন্ধ করুন'
    : 'পূর্ণ স্ক্রিন মোড চালু করুন';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isFullscreen}
      aria-label={label}
      title={isFullscreen ? 'পূর্ণ স্ক্রিন বন্ধ করুন (Esc)' : 'পূর্ণ স্ক্রিন মোড'}
      className={`fixed bottom-4 right-4 z-40 inline-flex h-10 w-10 items-center justify-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] sm:bottom-5 sm:right-5 ${
        isFullscreen
          ? 'rounded-lg border border-[#14533C] bg-[#14533C] text-white shadow-lg hover:bg-[#0F402E] modern-push-green modern:rounded-xl'
          : 'rounded-lg border border-[#D9D3C7] bg-white/95 text-[#14533C] shadow-md backdrop-blur-xs hover:border-[#14533C] hover:bg-[#14533C] hover:text-white modern-push-cream modern:rounded-xl'
      }`}
    >
      {isFullscreen ? (
        <Minimize2 className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Maximize2 className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
