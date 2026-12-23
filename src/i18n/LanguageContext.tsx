import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { storage } from '../storage/storage';
import { STRINGS } from './strings';
import type { Language, Strings } from './strings';

interface LanguageContextValue {
  language: Language;
  setLanguage: (l: Language) => void;
  toggleLanguage: () => void;
  t: Strings; // the strings for the current language
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/** Start in Japanese if the phone or browser is set to Japanese. */
function deviceLanguage(): Language {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale.startsWith('ja') ? 'ja' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(deviceLanguage);

  // A saved choice wins over the device language.
  useEffect(() => {
    storage.loadLanguage().then((saved) => {
      if (saved) setLanguageState(saved);
    });
  }, []);

  const setLanguage = useCallback((l: Language) => {
    setLanguageState(l);
    storage.saveLanguage(l);
  }, []);

  const toggleLanguage = useCallback(
    () => setLanguage(language === 'en' ? 'ja' : 'en'),
    [language, setLanguage],
  );

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage, t: STRINGS[language] }),
    [language, setLanguage, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
