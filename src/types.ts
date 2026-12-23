// Shared types used across the app.

export type Currency = 'JPY' | 'THB' | 'MMK';

export type CategoryId =
  | 'food'
  | 'transport'
  | 'shopping'
  | 'bills'
  | 'health'
  | 'fun'
  | 'other';

export interface Expense {
  id: string;
  title: string;
  amount: number; // in the expense's own currency
  currency: Currency;
  category: CategoryId;
  date: string; // 'YYYY-MM-DD' (a plain string avoids time zone bugs)
  note?: string;
  createdAt: number;
}

/** Exchange rates with USD as the base: 1 USD = rates[currency]. */
export interface RatesSnapshot {
  base: 'USD';
  rates: Record<Currency, number>;
  updatedAt: number; // ms since epoch, when the rates were published or saved
  source: 'api' | 'cache' | 'fallback';
}
