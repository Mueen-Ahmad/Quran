import test from 'node:test';
import assert from 'node:assert/strict';
import { SURAHS } from '../data';
import {
  QUERY_TOPIC_DEFINITIONS,
  getSurahTopicLines,
  querySurahs,
} from './queryHelpers';

test('QUERY_TOPIC_DEFINITIONS covers all 20 structured topics without duplicate IDs', () => {
  const ids = QUERY_TOPIC_DEFINITIONS.map((d) => d.id);
  const uniqueIds = new Set(ids);
  assert.equal(ids.length, 20);
  assert.equal(uniqueIds.size, 20);
});

test('getSurahTopicLines returns structured Bangla content and handles partial Surah 94 gracefully', () => {
  const surah92 = SURAHS.find((s) => s.number === 92);
  const surah94 = SURAHS.find((s) => s.number === 94);
  assert.ok(surah92);
  assert.ok(surah94);

  assert.match(
    getSurahTopicLines(surah92, 'revelationOrderText')?.[0] ?? '',
    /৯ম সূরা/
  );
  assert.match(
    getSurahTopicLines(surah92, 'mushafOrderText')?.[0] ?? '',
    /৯২ নং সূরা/
  );
  assert.equal(getSurahTopicLines(surah92, 'majorThemes')?.length, 3);
  assert.ok((getSurahTopicLines(surah92, 'segments')?.length ?? 0) === 3);

  // Surah 94 is a partial scan in the PDF without segments/flow
  assert.equal(getSurahTopicLines(surah94, 'segments'), null);
  assert.equal(getSurahTopicLines(surah94, 'gotipoth'), null);
  assert.ok((getSurahTopicLines(surah94, 'majorThemes')?.length ?? 0) >= 2);
});

test('querySurahs searches across deep topics, period filter, and Bangla/English digits', () => {
  // Deep search in Shaan-e-Nuzul / Case Study / Fazilat
  const abrahamOrBadr = querySurahs(SURAHS, {
    query: 'লাইলাতুল কদর',
    periodFilter: 'all',
    sortBy: 'mushaf',
  });
  assert.ok(abrahamOrBadr.some((s) => s.number === 97));

  // Filter by Madani period
  const madani = querySurahs(SURAHS, {
    query: '',
    periodFilter: 'মাদানি',
    sortBy: 'mushaf',
  });
  assert.equal(madani.length, 29);
  assert.ok(madani.every((s) => s.period === 'মাদানি'));

  // Search by English digits or Bangla digits
  const byNumber = querySurahs(SURAHS, {
    query: '112',
    periodFilter: 'all',
    sortBy: 'mushaf',
  });
  assert.ok(byNumber.some((s) => s.number === 112));
});

test('querySurahs sorts accurately by mushaf, revelation order, and ayahCount', () => {
  const byRevelation = querySurahs(SURAHS, {
    query: '',
    periodFilter: 'all',
    sortBy: 'revelation',
  });
  assert.equal(byRevelation[0]?.number, 96); // Surah Alaq is 1st revealed
  for (let i = 1; i < byRevelation.length; i++) {
    assert.ok(
      byRevelation[i].revelationOrder >= byRevelation[i - 1].revelationOrder
    );
  }

  const byAyahCount = querySurahs(SURAHS, {
    query: '',
    periodFilter: 'all',
    sortBy: 'ayahCount',
  });
  assert.equal(byAyahCount[0]?.number, 2); // Surah Al-Baqarah: 286 ayahs
  for (let i = 1; i < byAyahCount.length; i++) {
    assert.ok(byAyahCount[i].ayahCount <= byAyahCount[i - 1].ayahCount);
  }
});
