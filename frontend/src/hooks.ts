import { useEffect, useState } from 'react';
import { Category, SiteSettings, fetchCategories, fetchSiteSettings } from './services/api';

/** Loads something once and shares it between all pages. Failed requests are tried again on the next page. */
const shared = <T,>(load: () => Promise<T>) => {
  let request: Promise<T> | null = null;
  return () => {
    request ??= load().catch((error) => {
      request = null;
      throw error;
    });
    return request;
  };
};

const loadCategories = shared(async () => (await fetchCategories()).data);
const loadSettings = shared(fetchSiteSettings);

interface Loaded<T> {
  data: T | null;
  failed: boolean;
}

const useShared = <T,>(load: () => Promise<T>): Loaded<T> => {
  const [state, setState] = useState<Loaded<T>>({ data: null, failed: false });

  useEffect(() => {
    let active = true;
    load().then(
      (data) => active && setState({ data, failed: false }),
      (error) => {
        console.error(error);
        if (active) setState({ data: null, failed: true });
      },
    );
    return () => {
      active = false;
    };
  }, [load]);

  return state;
};

export const useCategories = (): Loaded<Category[]> => useShared(loadCategories);
export const useSettings = (): Loaded<SiteSettings> => useShared(loadSettings);

export type Language = 'en' | 'de';

const STORAGE_KEY = 'language';

/** The language of the longer texts: the visitor's last choice, else the browser language. */
export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'de') return saved;
    return navigator.language.startsWith('de') ? 'de' : 'en';
  });

  const choose = (next: Language) => {
    localStorage.setItem(STORAGE_KEY, next);
    setLanguage(next);
  };

  return [language, choose] as const;
};
