import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Currency, Expense, RatesSnapshot } from '../types';
import type { Language } from '../i18n/strings';

// One key per kind of data. The "v1" lets us change the shape later
// without crashing on old saved data.
const KEYS = {
  expenses: 'expenses:v1',
  displayCurrency: 'displayCurrency:v1',
  rates: 'rates:v1',
  language: 'language:v1',
};

async function readJson<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch (err) {
    console.warn(`Could not read ${key}`, err);
    return null;
  }
}

async function writeJson(key: string, value: unknown): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Could not save ${key}`, err);
  }
}

export const storage = {
  loadExpenses: async () => (await readJson<Expense[]>(KEYS.expenses)) ?? [],
  saveExpenses: (expenses: Expense[]) => writeJson(KEYS.expenses, expenses),

  loadDisplayCurrency: () => readJson<Currency>(KEYS.displayCurrency),
  saveDisplayCurrency: (c: Currency) => writeJson(KEYS.displayCurrency, c),

  loadRates: () => readJson<RatesSnapshot>(KEYS.rates),
  saveRates: (r: RatesSnapshot) => writeJson(KEYS.rates, r),

  loadLanguage: () => readJson<Language>(KEYS.language),
  saveLanguage: (l: Language) => writeJson(KEYS.language, l),
};
