import assert from 'node:assert/strict';
import test from 'node:test';
import { SURAHS } from '../data/index';
import { buildFlowPathSurahs, getFlowPathModeInfo } from './flowPathHelpers';

test('buildFlowPathSurahs sorts ascending by revelationOrder in nuzul mode', () => {
  const result = buildFlowPathSurahs(SURAHS, 'nuzul', 'all');
  assert.equal(result.length, 45);
  assert.equal(result[0].number, 96); // Alaq (revelationOrder 1)
  assert.equal(result[1].number, 73); // Muzzammil (revelationOrder 3)
  assert.equal(result[2].number, 74); // Muddathir (revelationOrder 4)
  assert.equal(result[result.length - 1].number, 110); // Nasr (revelationOrder 114)

  for (let i = 1; i < result.length; i++) {
    assert.ok(result[i].revelationOrder >= result[i - 1].revelationOrder);
  }
});

test('buildFlowPathSurahs sorts ascending by Mushaf number in mushaf mode', () => {
  const result = buildFlowPathSurahs(SURAHS, 'mushaf', 'all');
  assert.equal(result.length, 45);
  assert.equal(result[0].number, 70);
  assert.equal(result[result.length - 1].number, 114);

  for (let i = 1; i < result.length; i++) {
    assert.ok(result[i].number > result[i - 1].number);
  }
});

test('buildFlowPathSurahs filters cleanly by Makki or Madani period while preserving order', () => {
  const madaniNuzul = buildFlowPathSurahs(SURAHS, 'nuzul', 'মাদানি');
  assert.equal(madaniNuzul.length, 6);
  assert.deepEqual(
    madaniNuzul.map((s) => s.number),
    [76, 99, 98, 113, 114, 110].sort((a, b) => {
      const sa = SURAHS.find((x) => x.number === a)!;
      const sb = SURAHS.find((x) => x.number === b)!;
      return sa.revelationOrder - sb.revelationOrder;
    })
  );

  const makkiMushaf = buildFlowPathSurahs(SURAHS, 'mushaf', 'মাক্কি');
  assert.equal(makkiMushaf.length, 39);
  assert.equal(makkiMushaf[0].number, 70);
});

test('getFlowPathModeInfo returns distinct Bangla labels for nuzul and mushaf', () => {
  const nuzul = getFlowPathModeInfo('nuzul');
  const mushaf = getFlowPathModeInfo('mushaf');
  assert.match(nuzul.title, /তারতীব বিন-নুযুল/);
  assert.match(mushaf.title, /তারতীব ফিল-মুসহাফ/);
  assert.notEqual(nuzul.badgePrefix, mushaf.badgePrefix);
});
