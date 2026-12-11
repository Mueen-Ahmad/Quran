import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getThemeDisplayInfo,
  normalizeAppTheme,
  toggleAppTheme,
} from './themeHelpers';

test('normalizeAppTheme defaults safely to classic for invalid inputs', () => {
  assert.equal(normalizeAppTheme('modern'), 'modern');
  assert.equal(normalizeAppTheme('classic'), 'classic');
  assert.equal(normalizeAppTheme('unknown'), 'classic');
  assert.equal(normalizeAppTheme(null), 'classic');
  assert.equal(normalizeAppTheme(undefined), 'classic');
});

test('toggleAppTheme alternates cleanly between classic and modern', () => {
  assert.equal(toggleAppTheme('classic'), 'modern');
  assert.equal(toggleAppTheme('modern'), 'classic');
});

test('getThemeDisplayInfo returns accurate labels for switcher UI', () => {
  const classicInfo = getThemeDisplayInfo('classic');
  assert.equal(classicInfo.label, 'Classic View');
  assert.equal(classicInfo.nextLabel, 'Modern View');

  const modernInfo = getThemeDisplayInfo('modern');
  assert.equal(modernInfo.label, 'Modern View');
  assert.equal(modernInfo.nextLabel, 'Classic View');
});
