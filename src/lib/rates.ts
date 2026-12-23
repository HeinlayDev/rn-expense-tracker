import type { Currency, RatesSnapshot } from '../types';
import { CURRENCIES } from './currency';

// Free API, no key needed. Returns rates with USD as the base.
// Docs: https://www.exchangerate-api.com/docs/free
const RATES_URL = 'https://open.er-api.com/v6/latest/USD';

// The free API updates once a day, so asking more often is pointless.
export const RATES_MAX_AGE_MS = 12 * 60 * 60 * 1000;

/**
 * Rough rates used only when the app has never been online.
 * They let the app work on first launch without internet.
 */
export const FALLBACK_RATES: RatesSnapshot = {
  base: 'USD',
  rates: { JPY: 150, THB: 34, MMK: 2100 },
  updatedAt: 0,
  source: 'fallback',
};

interface ApiResponse {
  result: 'success' | 'error';
  time_last_update_unix?: number;
  rates?: Record<string, number>;
}

/** Download fresh rates. Throws if offline or the API fails. */
export async function fetchRates(timeoutMs = 8000): Promise<RatesSnapshot> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(RATES_URL, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as ApiResponse;
    return parseRates(data);
  } finally {
    clearTimeout(timer);
  }
}

/** Kept separate from fetch so it is easy to unit test. */
export function parseRates(data: ApiResponse): RatesSnapshot {
  if (data.result !== 'success' || !data.rates) {
    throw new Error('Rates API returned an error');
  }
  const rates = {} as Record<Currency, number>;
  for (const c of CURRENCIES) {
    const value = data.rates[c];
    if (typeof value !== 'number' || value <= 0) {
      throw new Error(`Missing rate for ${c}`);
    }
    rates[c] = value;
  }
  return {
    base: 'USD',
    rates,
    updatedAt: (data.time_last_update_unix ?? Date.now() / 1000) * 1000,
    source: 'api',
  };
}

export function isStale(snapshot: RatesSnapshot, now = Date.now()): boolean {
  return snapshot.source === 'fallback' || now - snapshot.updatedAt > RATES_MAX_AGE_MS;
}
