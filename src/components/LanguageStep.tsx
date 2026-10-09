"use client";

import React from "react";
import { Check, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Language } from "@/i18n/types";
import { useI18n } from "@/i18n";

interface LanguageStepProps {
  selectedLanguage: Language;
  onSelectLanguage: (lang: Language) => void;
  onBack?: () => void;
}

export function LanguageStep({
  selectedLanguage,
  onSelectLanguage,
  onBack,
}: LanguageStepProps) {
  const { t } = useI18n();
  const languages: Array<{
    code: Language;
    title: string;
    englishTitle: string;
    desc: string;
    subdesc: string;
    symbol: string;
  }> = [
      {
        code: "am",
        title: t("lang.amharicNative"),
        englishTitle: t("lang.amharic"),
        desc: t("studentOnboarding.language.amDesc"),
        subdesc: t("studentOnboarding.language.amSubdesc"),
        symbol: "ሀ-ሁ",
      },
      {
        code: "en",
        title: t("lang.englishNative"),
        englishTitle: t("lang.english"),
        desc: t("studentOnboarding.language.enDesc"),
        subdesc: t("studentOnboarding.language.enSubdesc"),
        symbol: "A-Z",
      },
    ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD] text-xs font-semibold mb-2">
          <Globe className="w-3.5 h-3.5 text-brand-gold" />
          <span>{t("studentOnboarding.language.badge")}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bricolage font-bold text-[#292907] dark:text-[#ece9dd]">
          {t("studentOnboarding.language.title")}
        </h1>
        <p className="text-base sm:text-lg font-manrope text-[#575757] dark:text-[#a0a597]">
          {t("studentOnboarding.language.subtitle")}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-lg mx-auto">
        {languages.map(({ code, title, englishTitle, desc, subdesc, symbol }) => {
          const isSelected = selectedLanguage === code;
          return (
            <Card
              key={code}
              className={`p-6 cursor-pointer border-2 transition-all duration-300 hover:scale-102 hover:shadow-lg relative group ${isSelected
                  ? "border-[#d9a441] bg-white dark:bg-[#1e2318] ring-2 ring-[#d9a441]/20 shadow-md"
                  : "border-[#e9e9e9] dark:border-[#2a3624] hover:border-[#d9a441]/60 bg-white dark:bg-[#182015]"
                }`}
              onClick={() => onSelectLanguage(code)}
            >
              {isSelected && (
                <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#d9a441] text-white flex items-center justify-center shadow-xs">
                  <Check className="w-4 h-4" />
                </div>
              )}

              <div className="w-12 h-12 rounded-2xl bg-[#F6F5F0] dark:bg-[#252e20] border border-[#EBE8DC] dark:border-[#333a2e] flex items-center justify-center font-bricolage font-bold text-lg text-[#292907] dark:text-[#ece9dd] mb-4 group-hover:scale-105 transition-transform">
                {symbol}
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#ece9dd]">
                    {title}
                  </h3>
                  {code === "am" && (
                    <span className="text-xs text-[#7A8272] dark:text-[#9da694] font-manrope">({englishTitle})</span>
                  )}
                </div>
                <p className="text-xs font-semibold text-[#40572D] dark:text-[#88a96e] font-manrope">
                  {desc}
                </p>
                <p className="text-xs text-[#7A8272] dark:text-[#9da694] font-manrope pt-1">
                  {subdesc}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {onBack && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-[#7A8272] dark:text-[#9da694] hover:text-[#292907] dark:hover:text-[#ece9dd] transition-colors cursor-pointer"
          >
            {t("studentOnboarding.language.backToWelcome")}
          </button>
        </div>
      )}
    </div>
  );
}
