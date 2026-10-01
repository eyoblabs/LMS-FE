"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { useTeacherSettingsStore } from "@/stores/teacher";
import { useAuthStore } from "@/stores/authStore";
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

let listeners: Array<() => void> = [];

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(callback: () => void) {
  listeners.push(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === LANG_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners = listeners.filter((l) => l !== callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): Language {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === "am" || stored === "en") return stored;
  } catch {
    /* ignore */
  }
  return "en";
}

function getServerSnapshot(): Language {
  return "en";
}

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
  // Synchronize localStorage with SSR snapshot to prevent hydration mismatches
  const localLang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const user = useAuthStore((s) => s.user);
  const authUserLanguage =
    user?.languagePreference === "am" || user?.languagePreference === "en"
      ? user.languagePreference
      : undefined;

  const settingsLanguage = useTeacherSettingsStore((s) => s.settings?.language);
  const fetchSettings = useTeacherSettingsStore((s) => s.fetchSettings);
  const changeLanguageRemote = useTeacherSettingsStore((s) => s.changeLanguage);

  // Load teacher preferences once if authenticated as an approved teacher
  useEffect(() => {
    if (user?.role === "teacher" && user?.isApprovedTeacher) {
      void fetchSettings();
    }
  }, [fetchSettings, user?.role, user?.isApprovedTeacher]);

  // Derived effective language: teacher settings > user profile preference > local storage
  const language: Language =
    user?.role === "teacher" && user?.isApprovedTeacher && settingsLanguage
      ? languageFromSettings(settingsLanguage)
      : authUserLanguage ?? localLang;

  // Reflect language on <html lang>
  useEffect(() => {
    document.documentElement.lang = language === "am" ? "am" : "en";
  }, [language]);

  const setLanguage = useCallback(
    (lang: Language) => {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        /* ignore */
      }
      emitChange();
      document.documentElement.lang = lang === "am" ? "am" : "en";

      // Persist quietly in background across user profile and teacher settings
      const currentUser = useAuthStore.getState().user;
      if (currentUser) {
        void useAuthStore.getState().updateProfile({ language_preference: lang });
        if (currentUser.role === "teacher" && currentUser.isApprovedTeacher) {
          void changeLanguageRemote(languageToSettings(lang));
        }
      }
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
