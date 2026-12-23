/** Small date helpers that work on 'YYYY-MM-DD' strings. */

const pad = (n: number) => String(n).padStart(2, '0');

export function toDateString(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function fromDateString(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function today(): string {
  return toDateString(new Date());
}

/** 'YYYY-MM-DD' -> 'YYYY-MM' */
export function monthKey(date: string): string {
  return date.slice(0, 7);
}

/** Move a 'YYYY-MM' key by n months (n can be negative). */
export function shiftMonth(key: string, n: number): string {
  const [y, m] = key.split('-').map(Number);
  const d = new Date(y, m - 1 + n, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-12' -> 'Dec 2026' */
export function monthLabel(key: string): string {
  const [y, m] = key.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/** '2026-12' -> 'Dec' */
export function shortMonthLabel(key: string): string {
  return MONTHS[Number(key.slice(5, 7)) - 1];
}
