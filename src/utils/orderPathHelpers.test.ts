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
  assert.equal(nuzulPath.length, 45);
  assert.equal(nuzulPath[0].surah.number, 96); // Al-Alaq (revelationOrder 1)
  assert.equal(nuzulPath[nuzulPath.length - 1].surah.number, 110); // An-Nasr (revelationOrder 114)
  const lailNode = nuzulPath.find((n) => n.surah.number === 92)!;
  assert.equal(lailNode.isCurrent, true);
  assert.equal(nuzulPath[0].isStudied, true);
  assert.equal(lailNode.orderBadge, 'নাযিল ক্রম ৯');

  const mushafPath = buildOrderPathNodes(SURAHS, 'mushaf', 70, []);
  assert.equal(mushafPath.length, 45);
  assert.equal(mushafPath[0].surah.number, 70);
  assert.equal(mushafPath[mushafPath.length - 1].surah.number, 114);
  assert.equal(mushafPath[0].isCurrent, true);
  assert.equal(mushafPath[0].orderBadge, 'সূরা নং ৭০');
});

test('getOrderNeighbors returns accurate prev and next nodes along each path', () => {
  const nuzulPath = buildOrderPathNodes(SURAHS, 'nuzul', 92);
  const nuzulNeighbors = getOrderNeighbors(nuzulPath, 92);
  assert.equal(nuzulNeighbors.prev?.surah.number, 87); // rev 8
  assert.equal(nuzulNeighbors.current?.surah.number, 92); // rev 9
  assert.equal(nuzulNeighbors.next?.surah.number, 89); // rev 10

  const mushafPath = buildOrderPathNodes(SURAHS, 'mushaf', 70);
  const mushafNeighbors = getOrderNeighbors(mushafPath, 70);
  assert.equal(mushafNeighbors.prev, null);
  assert.equal(mushafNeighbors.current?.surah.number, 70);
  assert.equal(mushafNeighbors.next?.surah.number, 71);
});

test('slicePathWindow centers around current Surah and handles edge clamping', () => {
  const mushafPath = buildOrderPathNodes(SURAHS, 'mushaf', 70);
  const startWindow = slicePathWindow(mushafPath, 70, 5);
  assert.equal(startWindow.visibleNodes.length, 5);
  assert.deepEqual(
    startWindow.visibleNodes.map((n) => n.surah.number),
    [70, 71, 72, 73, 74]
  );
  assert.equal(startWindow.hasBefore, false);
  assert.equal(startWindow.hasAfter, true);
  assert.equal(startWindow.hiddenAfterCount, 40);

  const midWindow = slicePathWindow(mushafPath, 92, 5);
  assert.deepEqual(
    midWindow.visibleNodes.map((n) => n.surah.number),
    [90, 91, 92, 93, 94]
  );
  assert.equal(midWindow.hasBefore, true);
  assert.equal(midWindow.hasAfter, true);
  assert.equal(midWindow.hiddenBeforeCount, 20);
  assert.equal(midWindow.hiddenAfterCount, 20);

  const endWindow = slicePathWindow(mushafPath, 114, 5);
  assert.deepEqual(
    endWindow.visibleNodes.map((n) => n.surah.number),
    [110, 111, 112, 113, 114]
  );
  assert.equal(endWindow.hasBefore, true);
  assert.equal(endWindow.hasAfter, false);
});
