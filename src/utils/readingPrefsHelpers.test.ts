import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FONT_SIZE_ORDER,
  normalizeColorMode,
  normalizeFontSize,
  stepFontSize,
  toggleColorMode,
} from './readingPrefsHelpers.ts';

test('normalizeColorMode defaults invalid values to light', () => {
  assert.equal(normalizeColorMode('dark'), 'dark');
  assert.equal(normalizeColorMode('light'), 'light');
  assert.equal(normalizeColorMode('sepia'), 'light');
  assert.equal(normalizeColorMode(null), 'light');
});

test('toggleColorMode flips cleanly between light and dark', () => {
  assert.equal(toggleColorMode('light'), 'dark');
  assert.equal(toggleColorMode('dark'), 'light');
});

test('normalizeFontSize accepts valid steps and defaults unknown values to md', () => {
  for (const level of FONT_SIZE_ORDER) {
    assert.equal(normalizeFontSize(level), level);
  }
  assert.equal(normalizeFontSize('xxl'), 'md');
  assert.equal(normalizeFontSize(undefined), 'md');
});

test('stepFontSize increments and decrements within bounds', () => {
  assert.equal(stepFontSize('sm', 'dec'), 'sm');
  assert.equal(stepFontSize('sm', 'inc'), 'md');
  assert.equal(stepFontSize('md', 'inc'), 'lg');
  assert.equal(stepFontSize('lg', 'inc'), 'xl');
  assert.equal(stepFontSize('xl', 'inc'), 'xl');
  assert.equal(stepFontSize('xl', 'dec'), 'lg');
});
