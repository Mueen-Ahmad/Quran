import type { SurahEntry } from '../types/surah';
import { toBanglaDigits } from './studyHelpers';

export type OrderPathKind = 'nuzul' | 'mushaf';

export interface OrderPathNode {
  surah: SurahEntry;
  position: number;
  total: number;
  orderBadge: string;
  isCurrent: boolean;
  isStudied: boolean;
}

export interface OrderPathWindow {
  visibleNodes: OrderPathNode[];
  hasBefore: boolean;
  hasAfter: boolean;
  hiddenBeforeCount: number;
  hiddenAfterCount: number;
  currentIndex: number;
}

export function buildOrderPathNodes(
  surahs: readonly SurahEntry[],
  kind: OrderPathKind,
  currentSurahNumber: number,
  studiedNumbers: readonly number[] = []
): OrderPathNode[] {
  const studiedSet = new Set(studiedNumbers);
  const sorted = [...surahs].sort((a, b) =>
    kind === 'nuzul'
      ? a.revelationOrder - b.revelationOrder || a.number - b.number
      : a.number - b.number
  );

  const total = sorted.length;

  return sorted.map((surah, idx) => ({
    surah,
    position: idx + 1,
    total,
    orderBadge:
      kind === 'nuzul'
        ? `নাযিল ক্রম ${toBanglaDigits(surah.revelationOrder)}`
        : `সূরা নং ${surah.banglaNumber}`,
    isCurrent: surah.number === currentSurahNumber,
    isStudied: studiedSet.has(surah.number),
  }));
}

export function getOrderNeighbors(
  nodes: readonly OrderPathNode[],
  currentSurahNumber: number
): {
  prev: OrderPathNode | null;
  current: OrderPathNode | null;
  next: OrderPathNode | null;
} {
  const idx = nodes.findIndex((node) => node.surah.number === currentSurahNumber);
  if (idx === -1) {
    return { prev: null, current: null, next: null };
  }
  return {
    prev: idx > 0 ? nodes[idx - 1] : null,
    current: nodes[idx],
    next: idx < nodes.length - 1 ? nodes[idx + 1] : null,
  };
}

export function slicePathWindow(
  nodes: readonly OrderPathNode[],
  currentSurahNumber: number,
  windowSize = 5
): OrderPathWindow {
  if (nodes.length === 0) {
    return {
      visibleNodes: [],
      hasBefore: false,
      hasAfter: false,
      hiddenBeforeCount: 0,
      hiddenAfterCount: 0,
      currentIndex: -1,
    };
  }

  const safeWindow = Math.max(1, windowSize);
  const foundIndex = nodes.findIndex(
    (node) => node.surah.number === currentSurahNumber
  );
  const currentIndex = foundIndex >= 0 ? foundIndex : 0;

  if (nodes.length <= safeWindow) {
    return {
      visibleNodes: [...nodes],
      hasBefore: false,
      hasAfter: false,
      hiddenBeforeCount: 0,
      hiddenAfterCount: 0,
      currentIndex,
    };
  }

  const half = Math.floor(safeWindow / 2);
  let start = currentIndex - half;
  let end = start + safeWindow;

  if (start < 0) {
    start = 0;
    end = safeWindow;
  } else if (end > nodes.length) {
    end = nodes.length;
    start = Math.max(0, end - safeWindow);
  }

  return {
    visibleNodes: nodes.slice(start, end),
    hasBefore: start > 0,
    hasAfter: end < nodes.length,
    hiddenBeforeCount: start,
    hiddenAfterCount: nodes.length - end,
    currentIndex,
  };
}
