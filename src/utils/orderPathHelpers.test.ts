import assert from 'node:assert/strict';
import test from 'node:test';
import { SURAHS } from '../data/index';
import {
  buildOrderPathNodes,
  getOrderNeighbors,
  slicePathWindow,
} from './orderPathHelpers';

test('buildOrderPathNodes orders by revelationOrder for nuzul and number for mushaf', () => {
  const nuzulPath = buildOrderPathNodes(SURAHS, 'nuzul', 92, [96, 92]);
  assert.equal(nuzulPath.length, 23);
  assert.equal(nuzulPath[0].surah.number, 96); // Al-Alaq (revelationOrder 1)
  assert.equal(nuzulPath[nuzulPath.length - 1].surah.number, 110); // An-Nasr (revelationOrder 114)
  assert.equal(nuzulPath[2].surah.number, 92); // Al-Lail (revelationOrder 9)
  assert.equal(nuzulPath[2].isCurrent, true);
  assert.equal(nuzulPath[0].isStudied, true);
  assert.equal(nuzulPath[2].orderBadge, 'নাযিল ক্রম ৯');

  const mushafPath = buildOrderPathNodes(SURAHS, 'mushaf', 92, []);
  assert.equal(mushafPath.length, 23);
  assert.equal(mushafPath[0].surah.number, 92);
  assert.equal(mushafPath[mushafPath.length - 1].surah.number, 114);
  assert.equal(mushafPath[0].isCurrent, true);
  assert.equal(mushafPath[0].orderBadge, 'সূরা নং ৯২');
});

test('getOrderNeighbors returns accurate prev and next nodes along each path', () => {
  const nuzulPath = buildOrderPathNodes(SURAHS, 'nuzul', 92);
  const nuzulNeighbors = getOrderNeighbors(nuzulPath, 92);
  assert.equal(nuzulNeighbors.prev?.surah.number, 111); // rev 6
  assert.equal(nuzulNeighbors.current?.surah.number, 92); // rev 9
  assert.equal(nuzulNeighbors.next?.surah.number, 93); // rev 11

  const mushafPath = buildOrderPathNodes(SURAHS, 'mushaf', 92);
  const mushafNeighbors = getOrderNeighbors(mushafPath, 92);
  assert.equal(mushafNeighbors.prev, null);
  assert.equal(mushafNeighbors.current?.surah.number, 92);
  assert.equal(mushafNeighbors.next?.surah.number, 93);
});

test('slicePathWindow centers around current Surah and handles edge clamping', () => {
  const mushafPath = buildOrderPathNodes(SURAHS, 'mushaf', 92);
  const startWindow = slicePathWindow(mushafPath, 92, 5);
  assert.equal(startWindow.visibleNodes.length, 5);
  assert.deepEqual(
    startWindow.visibleNodes.map((n) => n.surah.number),
    [92, 93, 94, 95, 96]
  );
  assert.equal(startWindow.hasBefore, false);
  assert.equal(startWindow.hasAfter, true);
  assert.equal(startWindow.hiddenAfterCount, 18);

  const midWindow = slicePathWindow(mushafPath, 100, 5);
  assert.deepEqual(
    midWindow.visibleNodes.map((n) => n.surah.number),
    [98, 99, 100, 101, 102]
  );
  assert.equal(midWindow.hasBefore, true);
  assert.equal(midWindow.hasAfter, true);
  assert.equal(midWindow.hiddenBeforeCount, 6);
  assert.equal(midWindow.hiddenAfterCount, 12);

  const endWindow = slicePathWindow(mushafPath, 114, 5);
  assert.deepEqual(
    endWindow.visibleNodes.map((n) => n.surah.number),
    [110, 111, 112, 113, 114]
  );
  assert.equal(endWindow.hasBefore, true);
  assert.equal(endWindow.hasAfter, false);
});
