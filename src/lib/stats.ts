import type { CategoryId, Currency, Expense, RatesSnapshot } from '../types';
import { convert } from './currency';
import { monthKey, shiftMonth } from './dates';

/** Only the expenses in one month ('YYYY-MM'). */
export function expensesInMonth(expenses: Expense[], key: string): Expense[] {
  return expenses.filter((e) => monthKey(e.date) === key);
}

/** Sum of expenses, converted into one display currency. */
export function totalIn(
  expenses: Expense[],
  currency: Currency,
  rates: RatesSnapshot['rates'],
): number {
  return expenses.reduce((sum, e) => sum + convert(e.amount, e.currency, currency, rates), 0);
}

/** Totals per category, largest first. Categories with 0 are left out. */
export function totalsByCategory(
  expenses: Expense[],
  currency: Currency,
  rates: RatesSnapshot['rates'],
): { category: CategoryId; total: number }[] {
  const map = new Map<CategoryId, number>();
  for (const e of expenses) {
    const value = convert(e.amount, e.currency, currency, rates);
    map.set(e.category, (map.get(e.category) ?? 0) + value);
  }
  return [...map.entries()]
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);
}

/** Totals for the last `count` months ending at `endKey`, oldest first. */
export function monthlyTotals(
  expenses: Expense[],
  endKey: string,
  count: number,
  currency: Currency,
  rates: RatesSnapshot['rates'],
): { month: string; total: number }[] {
  const result: { month: string; total: number }[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const key = shiftMonth(endKey, -i);
    result.push({ month: key, total: totalIn(expensesInMonth(expenses, key), currency, rates) });
  }
  return result;
}

/** Newest first: by date, then by when it was created. */
export function sortExpenses(expenses: Expense[]): Expense[] {
  return [...expenses].sort((a, b) =>
    a.date === b.date ? b.createdAt - a.createdAt : a.date < b.date ? 1 : -1,
  );
}
