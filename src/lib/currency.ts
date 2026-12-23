import type { Currency, RatesSnapshot } from '../types';

export const CURRENCIES: Currency[] = ['JPY', 'THB', 'MMK'];

export const CURRENCY_SYMBOL: Record<Currency, string> = {
  JPY: '¥',
  THB: '฿',
  MMK: 'K',
};

/**
 * Convert an amount between two currencies.
 * Rates are "1 USD = X", so we go amount -> USD -> target.
 */
export function convert(
  amount: number,
  from: Currency,
  to: Currency,
  rates: RatesSnapshot['rates'],
): number {
  if (from === to) return amount;
  const usd = amount / rates[from];
  return usd * rates[to];
}

/** JPY and MMK are shown without decimals, THB with two. */
export function formatMoney(amount: number, currency: Currency): string {
  const digits = currency === 'THB' ? 2 : 0;
  const fixed = amount.toFixed(digits);
  const [int, dec] = fixed.split('.');
  const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${CURRENCY_SYMBOL[currency]}${withCommas}${dec ? '.' + dec : ''}`;
}
