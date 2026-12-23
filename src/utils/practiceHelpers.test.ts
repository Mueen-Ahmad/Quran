import assert from 'node:assert/strict';
import test from 'node:test';
import { SURAHS } from '../data/index.ts';
import {
  buildFlashcardDeck,
  calculateStreakStats,
  createDefaultStreakState,
  generateQuizQuestions,
  normalizeStreakState,
  recordDailyActivity,
  shiftDateKey,
} from './practiceHelpers.ts';

test('shiftDateKey handles month and year boundaries accurately', () => {
  assert.equal(shiftDateKey('2026-01-01', -1), '2025-12-31');
  assert.equal(shiftDateKey('2026-02-28', 1), '2026-03-01');
  assert.equal(shiftDateKey('2026-05-10', -9), '2026-05-01');
});

test('streak recording and calculation tracks current, best, and 14-day window', () => {
  let state = createDefaultStreakState();
  state = recordDailyActivity(state, '2026-12-19', 1);
  state = recordDailyActivity(state, '2026-12-20', 2);
  state = recordDailyActivity(state, '2026-12-21', 2);

  // If today (2026-12-22) has no activity yet, yesterday's streak still holds
  const beforeToday = calculateStreakStats(state, '2026-12-22');
  assert.equal(beforeToday.currentStreak, 3);
  assert.equal(beforeToday.bestStreak, 3);
  assert.equal(beforeToday.todayCount, 0);
  assert.equal(beforeToday.goalMet, false);
  assert.equal(beforeToday.last14Days.length, 14);
  assert.equal(beforeToday.last14Days[13].isToday, true);

  // Record today's activity
  state = recordDailyActivity(state, '2026-12-22', 2);
  const afterToday = calculateStreakStats(state, '2026-12-22');
  assert.equal(afterToday.currentStreak, 4);
  assert.equal(afterToday.bestStreak, 4);
  assert.equal(afterToday.goalMet, true);
  assert.equal(afterToday.totalActiveDays, 4);
});

test('normalizeStreakState sanitizes invalid payloads safely', () => {
  const clean = normalizeStreakState({
    dailyGoal: 99,
    activityByDate: { '2026-12-20': 3, bad: 5, '2026-12-21': -2 },
    bestStreak: -4,
  });
  assert.equal(clean.dailyGoal, 2);
  assert.deepEqual(clean.activityByDate, { '2026-12-20': 3 });
  assert.equal(clean.bestStreak, 0);
});

test('generateQuizQuestions produces deterministic valid questions across categories', () => {
  const q1 = generateQuizQuestions(SURAHS, {
    category: 'mixed',
    count: 10,
    seed: 12345,
  });
  const q2 = generateQuizQuestions(SURAHS, {
    category: 'mixed',
    count: 10,
    seed: 12345,
  });
  assert.equal(q1.length, 10);
  assert.deepEqual(q1, q2);
  for (const q of q1) {
    assert.ok(q.options.length >= 2);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    assert.ok(q.explanation.length > 0);
  }
});

test('buildFlashcardDeck filters by period and due status', () => {
  const allMadani = buildFlashcardDeck(SURAHS, {
    periodFilter: 'মাদানি',
    deckMode: 'all',
    progress: { knownNumbers: [2], reviewNumbers: [3] },
  });
  assert.equal(allMadani.length, 29);

  const dueMadani = buildFlashcardDeck(SURAHS, {
    periodFilter: 'মাদানি',
    deckMode: 'due',
    progress: { knownNumbers: [2], reviewNumbers: [3] },
  });
  assert.equal(dueMadani.length, 28);
  assert.equal(
    dueMadani.some((s) => s.number === 2),
    false
  );
});
