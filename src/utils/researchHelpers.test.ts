import assert from 'node:assert/strict';
import test from 'node:test';
import { SURAHS } from '../data/index.ts';
import {
  THEME_CLUSTER_DEFINITIONS,
  buildConnectionChains,
  buildThemeClusters,
  compareSurahs,
} from './researchHelpers.ts';

test('buildThemeClusters returns populated clusters covering all definitions', () => {
  const clusters = buildThemeClusters(SURAHS);
  assert.equal(clusters.length, THEME_CLUSTER_DEFINITIONS.length);
  for (const c of clusters) {
    assert.ok(
      c.surahs.length > 0,
      `Expected cluster ${c.cluster.id} to match at least one surah`
    );
    assert.equal(c.makkiCount + c.madaniCount, c.surahs.length);
  }
});

test('compareSurahs calculates accurate deltas and direct links', () => {
  const fatiha = SURAHS.find((s) => s.number === 1)!;
  const baqara = SURAHS.find((s) => s.number === 2)!;
  const diff = compareSurahs(fatiha, baqara, SURAHS);

  assert.equal(diff.samePeriod, false);
  assert.equal(diff.ayahDelta, Math.abs(fatiha.ayahCount - baqara.ayahCount));
  assert.equal(diff.mushafGap, 1);
  assert.equal(
    diff.revelationGap,
    Math.abs(fatiha.revelationOrder - baqara.revelationOrder)
  );
  assert.equal(diff.directlyConnected, true);
  assert.ok(diff.sharedClusterIds.length === diff.sharedClusterTitles.length);
});

test('buildConnectionChains returns sorted chains meeting minimum length', () => {
  const chains = buildConnectionChains(SURAHS, 3);
  assert.ok(chains.length > 0, 'Expected at least one connection chain');
  for (const chain of chains) {
    assert.ok(chain.surahNumbers.length >= 3);
    assert.equal(chain.surahNumbers.length, chain.surahs.length);
  }
  for (let i = 1; i < chains.length; i++) {
    assert.ok(
      chains[i - 1].surahNumbers.length >= chains[i].surahNumbers.length
    );
  }
});
