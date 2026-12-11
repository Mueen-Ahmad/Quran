import type { AppTheme } from '../types/surah';

export const THEME_STORAGE_KEY = 'ek_nojore_quran_theme_v1';

export function normalizeAppTheme(value: unknown): AppTheme {
  return value === 'modern' ? 'modern' : 'classic';
}

export function toggleAppTheme(current: AppTheme): AppTheme {
  return current === 'classic' ? 'modern' : 'classic';
}

export function getThemeDisplayInfo(theme: AppTheme): {
  label: string;
  shortLabel: string;
  nextLabel: string;
} {
  if (theme === 'modern') {
    return {
      label: 'Modern View',
      shortLabel: 'Modern',
      nextLabel: 'Classic View',
    };
  }
  return {
    label: 'Classic View',
    shortLabel: 'Classic',
    nextLabel: 'Modern View',
  };
}
