import type { ColorMode, FontSizeLevel } from '../types/surah';

export const COLOR_MODE_STORAGE_KEY = 'ek_nojore_quran_color_mode_v1';
export const FONT_SIZE_STORAGE_KEY = 'ek_nojore_quran_font_size_v1';

export const FONT_SIZE_ORDER: readonly FontSizeLevel[] = ['sm', 'md', 'lg', 'xl'];

export const FONT_SIZE_LABELS: Record<FontSizeLevel, string> = {
  sm: 'ছোট',
  md: 'মাঝারি',
  lg: 'বড়',
  xl: 'খুব বড়',
};

export function normalizeColorMode(value: unknown): ColorMode {
  return value === 'dark' ? 'dark' : 'light';
}

export function toggleColorMode(current: ColorMode): ColorMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function normalizeFontSize(value: unknown): FontSizeLevel {
  if (value === 'sm' || value === 'md' || value === 'lg' || value === 'xl') {
    return value;
  }
  return 'md';
}

export function stepFontSize(
  current: FontSizeLevel,
  direction: 'inc' | 'dec'
): FontSizeLevel {
  const idx = FONT_SIZE_ORDER.indexOf(current);
  const safeIdx = idx === -1 ? 1 : idx;
  const nextIdx =
    direction === 'inc'
      ? Math.min(FONT_SIZE_ORDER.length - 1, safeIdx + 1)
      : Math.max(0, safeIdx - 1);
  return FONT_SIZE_ORDER[nextIdx];
}
