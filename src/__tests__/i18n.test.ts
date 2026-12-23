import { monthLabel, shortMonthLabel } from '../lib/dates';
import { STRINGS } from '../i18n/strings';

describe('month labels', () => {
  it('formats in English and Japanese', () => {
    expect(monthLabel('2026-12')).toBe('Dec 2026');
    expect(monthLabel('2026-12', 'ja')).toBe('2026年12月');
    expect(shortMonthLabel('2027-01', 'ja')).toBe('1月');
  });
});

describe('strings', () => {
  // TypeScript already checks the keys; this catches empty translations.
  function collect(obj: unknown, path = ''): string[] {
    if (typeof obj === 'string') return obj.trim() ? [] : [path];
    if (typeof obj === 'function') return [];
    return Object.entries(obj as object).flatMap(([k, v]) => collect(v, `${path}.${k}`));
  }

  it('has no empty Japanese text', () => {
    expect(collect(STRINGS.ja)).toEqual([]);
  });

  it('counts expenses in both languages', () => {
    expect(STRINGS.en.list.expenseCount(1)).toBe('1 expense');
    expect(STRINGS.en.list.expenseCount(3)).toBe('3 expenses');
    expect(STRINGS.ja.list.expenseCount(3)).toBe('3件');
  });
});
