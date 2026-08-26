"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useTeacherSettingsStore } from "@/stores/teacher";
import {
  LANG_STORAGE_KEY,
  Language,
  TranslationKey,
  languageFromSettings,
  languageToSettings,
} from "./types";
import { en } from "./locales/en";
import { am } from "./locales/am";

const DICTIONARIES = { en, am } as const;

interface I18nContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  /**
   * Translate a dot-path key, e.g. t("nav.dashboard"). Falls back to English.
   * Pass variables for "{n}"-style placeholders: t("dash.submissionsWaiting", { n: 3, s: "s" }).
   */
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function lookup(lang: Language, key: TranslationKey): string {
  const dict = DICTIONARIES[lang] as Record<string, unknown>;
  const fallback = DICTIONARIES.en as Record<string, unknown>;
  const value = key.split(".").reduce<unknown>(
    (node, part) => (node && typeof node === "object" ? (node as Record<string, unknown>)[part] : undefined),
    dict
  );
  if (typeof value === "string") return value;
  const fb = key.split(".").reduce<unknown>(
    (node, part) => (node && typeof node === "object" ? (node as Record<string, unknown>)[part] : undefined),
    fallback
  );
  return typeof fb === "string" ? fb : key;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Cached choice covers the first paint before settings arrive.
  const [cached, setCached] = useState<Language>("en");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        if (window.localStorage.getItem(LANG_STORAGE_KEY) === "am") setCached("am");
      } catch {
        /* storage unavailable */
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const settingsLanguage = useTeacherSettingsStore((s) => s.settings?.language);
  const fetchSettings = useTeacherSettingsStore((s) => s.fetchSettings);
  const changeLanguageRemote = useTeacherSettingsStore((s) => s.changeLanguage);

  // Load saved preferences once so the chosen language follows the account.
  useEffect(() => {
    void fetchSettings();
  }, [fetchSettings]);

  // Server settings are the source of truth once loaded; until then we
  // fall back to the locally cached choice.
  const language: Language = settingsLanguage
    ? languageFromSettings(settingsLanguage)
    : cached;

  // Reflect language on <html lang> for a11y and translation tools.
  useEffect(() => {
    document.documentElement.lang = language === "am" ? "am" : "en";
  }, [language]);

  const setLanguage = useCallback(
    (lang: Language) => {
      setCached(lang);
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        /* ignore */
      }
      // Persist quietly in the background; UI already switched optimistically.
      void changeLanguageRemote(languageToSettings(lang));
    },
    [changeLanguageRemote]
  );

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>) => {
      let text = lookup(language, key);
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          text = text.replaceAll(`{${k}}`, String(v));
        }
      }
      return text;
    },
    [language]
  );

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Safe outside the provider (falls back to English). */
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    return {
      language: "en",
      setLanguage: () => {},
      t: (key: TranslationKey, vars?: Record<string, string | number>) => {
        let text = lookup("en", key);
        if (vars) {
          for (const [k, v] of Object.entries(vars)) {
            text = text.replaceAll(`{${k}}`, String(v));
          }
        }
        return text;
      },
    };
  }
  return ctx;
}
