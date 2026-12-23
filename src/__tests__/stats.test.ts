import { shiftMonth } from '../lib/dates';
import { parseRates } from '../lib/rates';
import { expensesInMonth, monthlyTotals, sortExpenses, totalIn, totalsByCategory } from '../lib/stats';
import type { Expense } from '../types';

const rates = { JPY: 150, THB: 30, MMK: 2100 };

const make = (over: Partial<Expense>): Expense => ({
  id: Math.random().toString(),
  title: 'x',
  amount: 100,
  currency: 'JPY',
  category: 'food',
  date: '2026-12-01',
  createdAt: 0,
  ...over,
});

const expenses = [
  make({ amount: 1500, currency: 'JPY', category: 'food', date: '2026-12-03' }), // 300 THB
  make({ amount: 100, currency: 'THB', category: 'transport', date: '2026-12-10' }), // 100 THB
  make({ amount: 50, currency: 'THB', category: 'food', date: '2026-11-20' }),
];

describe('stats', () => {
  it('filters by month', () => {
    expect(expensesInMonth(expenses, '2026-12')).toHaveLength(2);
  });

  it('totals in one currency', () => {
    expect(totalIn(expensesInMonth(expenses, '2026-12'), 'THB', rates)).toBeCloseTo(400);
  });

  it('groups by category, largest first', () => {
    const result = totalsByCategory(expensesInMonth(expenses, '2026-12'), 'THB', rates);
    expect(result.map((r) => r.category)).toEqual(['food', 'transport']);
  });

  it('builds monthly totals oldest first', () => {
    const result = monthlyTotals(expenses, '2026-12', 3, 'THB', rates);
    expect(result.map((r) => r.month)).toEqual(['2026-10', '2026-11', '2026-12']);
    expect(result[1].total).toBeCloseTo(50);
  });

  it('sorts newest first', () => {
    expect(sortExpenses(expenses)[0].date).toBe('2026-12-10');
  });

  it('shifts months across years', () => {
    expect(shiftMonth('2027-01', -1)).toBe('2026-12');
    expect(shiftMonth('2026-12', 1)).toBe('2027-01');
  });
});

describe('parseRates', () => {
  it('reads the API answer', () => {
    const snap = parseRates({
      result: 'success',
      time_last_update_unix: 1_700_000_000,
      rates: { USD: 1, JPY: 150, THB: 34, MMK: 2100, EUR: 0.9 },
    });
    expect(snap.rates).toEqual({ JPY: 150, THB: 34, MMK: 2100 });
    expect(snap.source).toBe('api');
  });

  it('throws when a currency is missing', () => {
    expect(() => parseRates({ result: 'success', rates: { JPY: 150 } })).toThrow();
  });
});
