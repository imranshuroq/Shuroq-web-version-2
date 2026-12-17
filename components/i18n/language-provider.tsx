"use client";

import * as React from "react";

import {
  DEFAULT_LOCALE,
  dictionaries,
  isLocale,
  localeInfo,
  STORAGE_KEY,
  type Locale,
} from "./translations";

export type LanguageContextValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  /** Looks a key up in the active dictionary, falling back to English. */
  t: (key: string) => string;
};

const LanguageContext = React.createContext<LanguageContextValue | null>(null);

/* The stored language has to be applied before the browser paints, otherwise
   the page shows one frame of English laid out right-to-left. A layout effect
   runs before paint; the server has no layout effect, so it falls back to the
   ordinary one there. */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * Holds the active language and hands out translated strings.
 *
 * The language is a browser preference rather than a URL segment, so the
 * server always renders English. The root layout pairs this with a tiny
 * inline script that puts the stored `lang` and `dir` on <html> before the
 * first paint; this provider then reads the same value back so React's state
 * agrees with the document.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>(DEFAULT_LOCALE);

  useIsomorphicLayoutEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // A browser with storage blocked still gets English; nothing to recover.
    }
    if (isLocale(stored) && stored !== DEFAULT_LOCALE) {
      setLocaleState(stored);
    }
  }, []);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage is unavailable; the language still applies for this page.
    }
    const root = document.documentElement;
    root.lang = next;
    root.dir = localeInfo[next].dir;
  }, []);

  const t = React.useCallback(
    (key: string) => dictionaries[locale][key] ?? dictionaries[DEFAULT_LOCALE][key] ?? key,
    [locale],
  );

  const value = React.useMemo<LanguageContextValue>(
    () => ({ locale, dir: localeInfo[locale].dir, setLocale, t }),
    [locale, setLocale, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/**
 * A page's copy in every language.
 *
 * Each page keeps its own file of strings under `components/i18n/pages`, so
 * two pages never have to agree on a key, and a page can be translated
 * without touching the shared dictionary.
 */
export type PageCopy = Record<Locale, Record<string, string>>;

/**
 * Picks the active language out of a page's copy.
 *
 * A page body is a client component, so it can ask which language the visitor
 * chose and read the right set of strings. A locale that is missing a string
 * falls back to English rather than showing a blank.
 */
export function useCopy<T extends PageCopy>(copy: T): T[Locale] {
  const { locale } = useLanguage();
  return copy[locale] ?? copy[DEFAULT_LOCALE];
}

/**
 * A translator for one or more sets of copy.
 *
 * The returned function takes the English text that is on the page and returns
 * the same text in the visitor's language. An untranslated line is returned
 * unchanged, so a half-finished translation shows English rather than a blank
 * or a key.
 *
 * Several sets of copy can be passed: a page's own strings first, then the
 * shared ones, so a shared string never overrides a page-specific one.
 */
export function useText(...copies: PageCopy[]): (text: string) => string {
  const { locale } = useLanguage();
  const tables = copies
    .map((copy) => (copy as Record<string, Record<string, string>>)[locale])
    .filter(Boolean) as Record<string, string>[];

  return (text: string) => {
    for (const table of tables) {
      const hit = table[text];
      if (hit) return hit;
    }
    return text;
  };
}

/** The active language, its direction, and a `t` for looking strings up. */
export function useLanguage(): LanguageContextValue {
  const context = React.useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside a <LanguageProvider>.");
  }
  return context;
}
