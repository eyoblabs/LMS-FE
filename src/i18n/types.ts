import { en } from "./locales/en";

export type Translations = typeof en;

/** Dot-path of every leaf in the dictionary, e.g. "nav.dashboard". */
export type FlattenKeys<T> = T extends string
  ? ""
  : {
      [K in keyof T & string]: T[K] extends string ? K : `${K}.${FlattenKeys<T[K]>}`;
    }[keyof T & string];

export type TranslationKey = FlattenKeys<Translations>;

export type Language = "en" | "am";

export const LANG_STORAGE_KEY = "gubaye-lang";

/** Maps the backend settings value to the internal language code. */
export function languageFromSettings(settingsLanguage?: string | null): Language {
  return settingsLanguage === "አማርኛ" ? "am" : "en";
}

/** Maps the internal code back to the backend settings value. */
export function languageToSettings(language: Language): "English" | "አማርኛ" {
  return language === "am" ? "አማርኛ" : "English";
}
