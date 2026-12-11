import { X } from 'lucide-react';
import { BOOK_METADATA } from '../data';
import { toBanglaDigits } from '../utils/studyHelpers';
import { LeafSprig } from './NatureAccents';

interface BookInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookInfoModal({ isOpen, onClose }: BookInfoModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-info-title"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E5E0D5] bg-[#FBF9F4] p-6 shadow-xl sm:p-8 modern:rounded-[28px] modern-parchment-scroll">
        <LeafSprig className="absolute left-4 top-3 h-8 w-10 -scale-x-100 opacity-80" />
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E0D5] pb-4 modern:border-b-2 modern:border-[#8A5E36]/25">
          <div className="modern:pl-8">
            <div className="text-xs font-medium text-[#9A5B13] modern:font-semibold modern:text-[#78350F]">
              গ্রন্থ ও অধ্যয়ন পদ্ধতি পরিচিতি
            </div>
            <h2
              id="book-info-title"
              className="font-serif-bn mt-1 text-2xl font-bold text-[#14533C] modern:text-[#4A2B13]"
            >
              {BOOK_METADATA.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="পরিচিতি বন্ধ করুন"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E0D5] bg-white text-[#5C5850] hover:text-[#1C1B18] modern-push-cream modern:rounded-xl"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 border-b border-[#E5E0D5] pb-5 text-sm modern:border-b-2 modern:border-[#8A5E36]/25">
          <div>
            <dt className="text-xs text-[#5C5850] modern:text-[#6B4E31]">লেখক</dt>
            <dd className="mt-0.5 font-semibold text-[#1C1B18] modern:text-[#3A220F]">
              {BOOK_METADATA.author}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#5C5850] modern:text-[#6B4E31]">প্রকাশনী</dt>
            <dd className="mt-0.5 font-semibold text-[#1C1B18] modern:text-[#3A220F]">
              {BOOK_METADATA.publisher}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#5C5850] modern:text-[#6B4E31]">অন্তর্ভুক্ত সূরা</dt>
            <dd className="mt-0.5 font-semibold text-[#1C1B18] modern:text-[#3A220F]">
              {BOOK_METADATA.coveredRange} ({toBanglaDigits(BOOK_METADATA.totalSurahs)}টি)
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#5C5850] modern:text-[#6B4E31]">মুদ্রিত পৃষ্ঠা</dt>
            <dd className="mt-0.5 font-semibold text-[#1C1B18] modern:text-[#3A220F]">
              {BOOK_METADATA.pageRange}
            </dd>
          </div>
        </dl>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#292622] modern:text-[#2D2419]">
          <h3 className="font-serif-bn text-base font-bold text-[#1C1B18] modern:text-[#4A2B13]">
            পাঁচ স্তরের কাঠামোবদ্ধ অধ্যয়ন প্রক্রিয়া
          </h3>
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              <strong>পরিচিতি ও মূল কাঠামো:</strong> তারতীব বিন-নুযুল, তারতীব ফিল-মুসহাফ, নামের রহস্য এবং প্রধান ৩টি থিম।
            </li>
            <li>
              <strong>সম্পর্ক ও শানে নুযুল:</strong> সূরার শুরু-শেষের সংগতি, পূর্ববর্তী সূরার সাথে যোগসূত্র এবং নাযিলের ঐতিহাসিক প্রেক্ষাপট।
            </li>
            <li>
              <strong>সেগমেন্ট, ফজিলত ও কার্যকারণ:</strong> মূল আলোচনার বিভাজন, সহীহ হাদীসে বর্ণিত ফজিলত এবং বাস্তব জীবনমুখী কার্যকারণ।
            </li>
            <li>
              <strong>গতিপথ ও আয়াত ওভারভিউ:</strong> সেন্ট্রাল থিম, ৪ ধাপের বর্ণনাপ্রবাহ ও আয়াতভিত্তিক সারসংক্ষেপ।
            </li>
            <li>
              <strong>কেইস-স্টাডি ও তাদাব্বুর:</strong> সমসাময়িক বাস্তবতার আলোকে অনুধাবন এবং আপনার নিজস্ব ভাবনা সংরক্ষণ।
            </li>
          </ol>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center rounded-lg bg-[#14533C] px-5 text-sm font-medium text-white hover:bg-[#0F402E] modern-push-green modern:rounded-xl modern:font-bold"
          >
            পাঠে ফিরে যান
          </button>
        </div>
      </div>
    </div>
  );
}
