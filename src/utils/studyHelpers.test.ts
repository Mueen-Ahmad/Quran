import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildStudyNotesMarkdown,
  calculateStudyProgress,
  filterSurahs,
  getAdjacentSurahs,
  toBanglaDigits,
  toEnglishDigits,
} from './studyHelpers';
import type { SurahEntry } from '../types/surah';
import { SURAHS } from '../data';

const sampleSurahs: SurahEntry[] = [
  {
    number: 92,
    banglaNumber: '৯২',
    shortName: 'লাইল',
    nameBangla: 'সূরা লাইল',
    nameArabic: 'سُورَةُ اللَّيْلِ',
    revelationOrder: 9,
    revelationOrderText: '৯ম সূরা',
    mushafOrderText: '৯২ নং সূরা',
    period: 'মাক্কি',
    revelationStage: 'মাক্কি যুগের শুরুর দিকে নাযিল',
    ayahCount: 21,
    ayahCountBangla: '২১',
    bookPageStart: 490,
    nameOrigin: 'রাত অর্থে লাইল',
    majorThemes: ['মানুষের উপকারী স্বভাব', 'মানুষের অপকারী স্বভাব'],
    startEndConnection: 'রাত ও দিনের আলোচনা দিয়ে শুরু',
    otherSurahConnection: {
      connectedSurahName: 'সূরা শামস',
      text: 'শামসের সাথে সম্পর্ক',
    },
    shaneNuzul: { text: 'শানে নুযুল বিবরণ' },
    centralTheme: 'মানুষের কর্মের প্রকৃতি ও তার সম্পদ',
    caseStudy: { text: 'কেইস-স্টাডি বিবরণ' },
    reflections: [{ text: 'তাদাব্বুর বিবরণ', source: 'তাফসীর' }],
  },
  {
    number: 98,
    banglaNumber: '৯৮',
    shortName: 'বাইয়িনা',
    nameBangla: 'সূরা বাইয়িনা',
    nameArabic: 'سُورَةُ الْبَيِّنَةِ',
    revelationOrder: 100,
    revelationOrderText: '১০০-তম সূরা',
    mushafOrderText: '৯৮ নং সূরা',
    period: 'মাদানি',
    revelationStage: 'মাদানি যুগের শুরুতে নাযিল',
    ayahCount: 8,
    ayahCountBangla: '৮',
    bookPageStart: 520,
    nameOrigin: 'অকাট্য প্রমাণ অর্থে বাইয়িনা',
    majorThemes: ['কুরআনের বৈশিষ্ট্য'],
    startEndConnection: 'শুরু-শেষ সম্পর্ক',
    otherSurahConnection: {
      connectedSurahName: 'সূরা কদর',
      connectedSurahNumber: 97,
      text: 'সূরা কদরের সাথে সম্পর্ক',
    },
    shaneNuzul: { text: 'মাদানি যুগের প্রেক্ষাপট' },
    centralTheme: 'ওহির দিক-নির্দেশনা এবং ঈমান-কুফরের পার্থক্য',
    caseStudy: { text: 'দিক-নির্দেশনা ছাড়া মানুষ চলতে পারে না' },
    reflections: [{ text: 'নিয়ত বিশুদ্ধকরণ', source: 'কুরতুবি' }],
  },
];

test('toBanglaDigits and toEnglishDigits convert accurately', () => {
  assert.equal(toBanglaDigits(114), '১১৪');
  assert.equal(toBanglaDigits('92-114'), '৯২-১১৪');
  assert.equal(toEnglishDigits('৯৮'), '98');
});

test('filterSurahs matches Bangla name, Bangla digits, English digits, and period', () => {
  assert.equal(
    filterSurahs(sampleSurahs, { query: 'লাইল', periodFilter: 'all' }).length,
    1
  );
  assert.equal(
    filterSurahs(sampleSurahs, { query: '৯৮', periodFilter: 'all' })[0]?.number,
    98
  );
  assert.equal(
    filterSurahs(sampleSurahs, { query: '92', periodFilter: 'all' })[0]?.number,
    92
  );
  assert.equal(
    filterSurahs(sampleSurahs, { query: '', periodFilter: 'মাদানি' }).length,
    1
  );
  assert.equal(
    filterSurahs(sampleSurahs, {
      query: '',
      periodFilter: 'all',
      onlyStudied: true,
      studiedNumbers: [92],
    }).length,
    1
  );
});

test('calculateStudyProgress counts unique valid surahs and splits Makki/Madani', () => {
  const summary = calculateStudyProgress(sampleSurahs, [92, 92, 999]);
  assert.equal(summary.completedCount, 1);
  assert.equal(summary.totalCount, 2);
  assert.equal(summary.percentage, 50);
  assert.equal(summary.completedBangla, '১');
  assert.equal(summary.percentageBangla, '৫০');
  assert.equal(summary.makkiCompleted, 1);
  assert.equal(summary.makkiTotal, 1);
  assert.equal(summary.madaniCompleted, 0);
  assert.equal(summary.madaniTotal, 1);
});

test('getAdjacentSurahs returns previous and next entries safely', () => {
  const first = getAdjacentSurahs(sampleSurahs, 92);
  assert.equal(first.prev, null);
  assert.equal(first.next?.number, 98);

  const last = getAdjacentSurahs(sampleSurahs, 98);
  assert.equal(last.prev?.number, 92);
  assert.equal(last.next, null);
});

test('buildStudyNotesMarkdown formats studied surahs and user notes', () => {
  const md = buildStudyNotesMarkdown(
    sampleSurahs,
    { 92: 'অন্তরের প্রশান্তির জন্য দান করা জরুরি।' },
    [92]
  );
  assert.match(md, /৯২\. সূরা লাইল/);
  assert.match(md, /অধ্যয়ন সম্পন্ন/);
  assert.match(md, /অন্তরের প্রশান্তির জন্য দান করা জরুরি/);
});

test('SURAHS dataset contains complete sequential Surahs 92 through 114', () => {
  assert.equal(SURAHS.length, 23);
  SURAHS.forEach((surah, idx) => {
    assert.equal(surah.number, 92 + idx);
    assert.ok(surah.nameBangla.length > 0);
    assert.ok(surah.nameArabic.length > 0);
    assert.ok(surah.majorThemes.length >= 2);
    assert.ok(surah.reflections.length >= 1);
  });
});
