import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Currency, Expense, RatesSnapshot } from '../types';
import { storage } from '../storage/storage';
import { FALLBACK_RATES, fetchRates, isStale } from '../lib/rates';

type NewExpense = Omit<Expense, 'id' | 'createdAt'>;

interface ExpensesContextValue {
  ready: boolean;
  expenses: Expense[];
  addExpense: (e: NewExpense) => void;
  updateExpense: (id: string, changes: NewExpense) => void;
  deleteExpense: (id: string) => void;

  displayCurrency: Currency;
  setDisplayCurrency: (c: Currency) => void;

  rates: RatesSnapshot;
  ratesLoading: boolean;
  ratesError: string | null;
  refreshRates: () => Promise<void>;
}

const ExpensesContext = createContext<ExpensesContextValue | null>(null);

const makeId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export function ExpensesProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [displayCurrency, setDisplayCurrencyState] = useState<Currency>('JPY');
  const [rates, setRates] = useState<RatesSnapshot>(FALLBACK_RATES);
  const [ratesLoading, setRatesLoading] = useState(false);
  const [ratesError, setRatesError] = useState<string | null>(null);

  // Download new rates. If that fails (offline), keep whatever we already have.
  const refreshRates = useCallback(async () => {
    setRatesLoading(true);
    setRatesError(null);
    try {
      const fresh = await fetchRates();
      setRates(fresh);
      await storage.saveRates(fresh);
    } catch {
      setRatesError('Could not update rates. Using saved rates.');
    } finally {
      setRatesLoading(false);
    }
  }, []);

  // Load everything once when the app starts.
  useEffect(() => {
    (async () => {
      const [savedExpenses, savedCurrency, savedRates] = await Promise.all([
        storage.loadExpenses(),
        storage.loadDisplayCurrency(),
        storage.loadRates(),
      ]);
      setExpenses(savedExpenses);
      if (savedCurrency) setDisplayCurrencyState(savedCurrency);
      const cached = savedRates ? { ...savedRates, source: 'cache' as const } : FALLBACK_RATES;
      setRates(cached);
      setReady(true);
      if (isStale(cached)) refreshRates();
    })();
  }, [refreshRates]);

  // Save the list whenever it changes (after the first load finished).
  useEffect(() => {
    if (ready) storage.saveExpenses(expenses);
  }, [expenses, ready]);

  const addExpense = useCallback(
    (e: NewExpense) => setExpenses((prev) => [...prev, { ...e, id: makeId(), createdAt: Date.now() }]),
    [],
  );

  const updateExpense = useCallback(
    (id: string, changes: NewExpense) =>
      setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, ...changes } : e))),
    [],
  );

  const deleteExpense = useCallback(
    (id: string) => setExpenses((prev) => prev.filter((e) => e.id !== id)),
    [],
  );

  const setDisplayCurrency = useCallback((c: Currency) => {
    setDisplayCurrencyState(c);
    storage.saveDisplayCurrency(c);
  }, []);

  const value = useMemo(
    () => ({
      ready,
      expenses,
      addExpense,
      updateExpense,
      deleteExpense,
      displayCurrency,
      setDisplayCurrency,
      rates,
      ratesLoading,
      ratesError,
      refreshRates,
    }),
    [ready, expenses, addExpense, updateExpense, deleteExpense, displayCurrency,
      setDisplayCurrency, rates, ratesLoading, ratesError, refreshRates],
  );

  return <ExpensesContext.Provider value={value}>{children}</ExpensesContext.Provider>;
}

export function useExpenses(): ExpensesContextValue {
  const ctx = useContext(ExpensesContext);
  if (!ctx) throw new Error('useExpenses must be used inside <ExpensesProvider>');
  return ctx;
}
