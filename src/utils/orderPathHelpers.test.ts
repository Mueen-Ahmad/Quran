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
  assert.equal(nuzulPath.length, 114);
  assert.equal(nuzulPath[0].surah.number, 96); // Al-Alaq (revelationOrder 1)
  assert.equal(nuzulPath[nuzulPath.length - 1].surah.number, 110); // An-Nasr (revelationOrder 114)
  const lailNode = nuzulPath.find((n) => n.surah.number === 92)!;
  assert.equal(lailNode.isCurrent, true);
  assert.equal(nuzulPath[0].isStudied, true);
  assert.equal(lailNode.orderBadge, 'নাযিল ক্রম ৯');

  const mushafPath = buildOrderPathNodes(SURAHS, 'mushaf', 1, []);
  assert.equal(mushafPath.length, 114);
  assert.equal(mushafPath[0].surah.number, 1);
  assert.equal(mushafPath[mushafPath.length - 1].surah.number, 114);
  assert.equal(mushafPath[0].isCurrent, true);
  assert.equal(mushafPath[0].orderBadge, 'সূরা নং ১');
});

test('getOrderNeighbors returns accurate prev and next nodes along each path', () => {
  const nuzulPath = buildOrderPathNodes(SURAHS, 'nuzul', 92);
  const nuzulNeighbors = getOrderNeighbors(nuzulPath, 92);
  assert.equal(nuzulNeighbors.prev?.surah.number, 87); // rev 8
  assert.equal(nuzulNeighbors.current?.surah.number, 92); // rev 9
  assert.equal(nuzulNeighbors.next?.surah.number, 89); // rev 10

  const mushafPath = buildOrderPathNodes(SURAHS, 'mushaf', 1);
  const mushafNeighbors = getOrderNeighbors(mushafPath, 1);
  assert.equal(mushafNeighbors.prev, null);
  assert.equal(mushafNeighbors.current?.surah.number, 1);
  assert.equal(mushafNeighbors.next?.surah.number, 2);

  const linkNeighbors = getOrderNeighbors(mushafPath, 40);
  assert.equal(linkNeighbors.prev?.surah.number, 39);
  assert.equal(linkNeighbors.next?.surah.number, 41);
});

test('slicePathWindow centers around current Surah and handles edge clamping', () => {
  const mushafPath = buildOrderPathNodes(SURAHS, 'mushaf', 1);
  const startWindow = slicePathWindow(mushafPath, 1, 5);
  assert.equal(startWindow.visibleNodes.length, 5);
  assert.deepEqual(
    startWindow.visibleNodes.map((n) => n.surah.number),
    [1, 2, 3, 4, 5]
  );
  assert.equal(startWindow.hasBefore, false);
  assert.equal(startWindow.hasAfter, true);
  assert.equal(startWindow.hiddenAfterCount, 109);

  const midWindow = slicePathWindow(mushafPath, 57, 5);
  assert.deepEqual(
    midWindow.visibleNodes.map((n) => n.surah.number),
    [55, 56, 57, 58, 59]
  );
  assert.equal(midWindow.hasBefore, true);
  assert.equal(midWindow.hasAfter, true);
  assert.equal(midWindow.hiddenBeforeCount, 54);
  assert.equal(midWindow.hiddenAfterCount, 55);

  const endWindow = slicePathWindow(mushafPath, 114, 5);
  assert.deepEqual(
    endWindow.visibleNodes.map((n) => n.surah.number),
    [110, 111, 112, 113, 114]
  );
  assert.equal(endWindow.hasBefore, true);
  assert.equal(endWindow.hasAfter, false);
});
