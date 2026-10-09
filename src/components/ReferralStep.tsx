"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n";

interface ReferralStepProps {
  referralSource: string;
  otherText?: string;
  onSelectSource: (source: string) => void;
  onOtherTextChange?: (text: string) => void;
  onBack: () => void;
  onNext: () => void;
}

const referralOptions = [
  { id: "facebook", labelKey: "studentOnboarding.referral.options.facebook", icon: "/assets/facebook.png" },
  { id: "instagram", labelKey: "studentOnboarding.referral.options.instagram", icon: "/assets/instagram.png" },
  { id: "telegram", labelKey: "studentOnboarding.referral.options.telegram", icon: "/assets/telegram.png" },
  { id: "tiktok", labelKey: "studentOnboarding.referral.options.tiktok", icon: "/assets/tiktok.png" },
  { id: "youtube", labelKey: "studentOnboarding.referral.options.youtube", icon: "/assets/youtube.png" },
  { id: "twitter", labelKey: "studentOnboarding.referral.options.twitter", icon: "/assets/twitter-x-logo.webp" },
  { id: "friend", labelKey: "studentOnboarding.referral.options.friend", icon: "👥" },
  { id: "church", labelKey: "studentOnboarding.referral.options.church", icon: "⛪" },
  { id: "other", labelKey: "studentOnboarding.referral.options.other", icon: "/assets/other.png" },
] as const;

export function ReferralStep({
  referralSource,
  otherText = "",
  onSelectSource,
  onOtherTextChange,
  onBack,
  onNext,
}: ReferralStepProps) {
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (referralSource === "other") {
      inputRef.current?.focus();
    }
  }, [referralSource]);

  const suggestions = [
    t("studentOnboarding.referral.suggestions.google"),
    t("studentOnboarding.referral.suggestions.broadcast"),
    t("studentOnboarding.referral.suggestions.conference"),
    t("studentOnboarding.referral.suggestions.fellowship"),
    t("studentOnboarding.referral.suggestions.flyer"),
  ];

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-1 mb-2">
        <span className="text-3xl leading-none">📢</span>
        <h1 className="text-2xl sm:text-3xl font-bricolage font-bold text-[#292907] dark:text-[#ece9dd]">
          {t("studentOnboarding.referral.title")}
        </h1>
        <p className="font-manrope text-xs sm:text-sm text-[#575757] dark:text-[#a0a597]">
          {t("studentOnboarding.referral.subtitle")}
        </p>
      </div>

      {/* 3x3 Options Grid */}
      <div className="grid grid-cols-3 gap-2 sm:gap-2.5 max-w-lg mx-auto">
        {referralOptions.map(({ id, labelKey, icon }) => {
          const label = t(labelKey);
          const isSelected = referralSource === id;
          return (
            <Card
              key={id}
              className={`p-2.5 sm:p-3 cursor-pointer border-2 transition-all duration-200 text-center flex flex-col items-center justify-center select-none ${
                isSelected
                  ? "border-[#d9a441] bg-[#faf8f2] dark:bg-[#252e20] shadow-xs"
                  : "border-[#e9e9e9] dark:border-[#2a3624] hover:border-[#d9a441]/50 bg-white dark:bg-[#1e2318]"
              }`}
              onClick={() => onSelectSource(id)}
            >
              <div className="w-7 h-7 mb-1.5 flex items-center justify-center">
                {icon.startsWith("/") ? (
                  <Image
                    src={icon}
                    alt={label}
                    width={26}
                    height={26}
                    className="w-6 h-6 object-contain"
                  />
                ) : (
                  <span className="text-xl leading-none">{icon}</span>
                )}
              </div>
              <p className="font-manrope text-xs font-semibold text-[#292907] dark:text-[#ece9dd] truncate w-full">
                {label}
              </p>
            </Card>
          );
        })}
      </div>

      {/* Production-Grade Write-In Input for 'Other' */}
      {referralSource === "other" && (
        <div className="max-w-lg mx-auto w-full p-3 sm:p-3.5 rounded-2xl bg-[#FAF8F2] dark:bg-[#222A1C] border border-[#D9A441] shadow-xs space-y-2.5 animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#292907] dark:text-[#ece9dd] font-manrope">
              <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
              <span>{t("studentOnboarding.referral.otherLabel")}</span>
            </div>
            <span className="text-[11px] font-mono text-[#7E8272] dark:text-[#A0A597]">
              {otherText.length}/255
            </span>
          </div>

          {/* Quick Suggestion Pills */}
          <div className="flex flex-wrap gap-1.5">
            {suggestions.map((suggestion) => {
              const isPillActive = otherText.trim().toLowerCase() === suggestion.trim().toLowerCase();
              return (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => onOtherTextChange?.(suggestion)}
                  className={`text-[11px] font-manrope px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                    isPillActive
                      ? "bg-[#D9A441] text-[#292907] border-[#D9A441] font-bold shadow-2xs"
                      : "bg-white dark:bg-[#1E2318] text-[#575757] dark:text-[#ECE9DD] border-[#E8E6DC] dark:border-[#333E2B] hover:border-[#D9A441]/60 font-medium"
                  }`}
                >
                  {suggestion}
                </button>
              );
            })}
          </div>

          {/* Interactive Text Input */}
          <div className="relative">
            <input
              ref={inputRef}
              id="referral-other-input"
              type="text"
              value={otherText}
              onChange={(e) => onOtherTextChange?.(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  onNext();
                }
              }}
              placeholder={t("studentOnboarding.referral.otherPlaceholder")}
              maxLength={255}
              className="w-full h-10 pl-3.5 pr-8 rounded-xl border border-[#D9A441]/70 bg-white dark:bg-[#1E2318] text-[#292907] dark:text-[#ece9dd] placeholder:text-[#a0a597] text-xs sm:text-sm font-manrope focus:outline-none focus:ring-2 focus:ring-[#D9A441]/30 transition-all shadow-2xs"
            />
            {otherText.length > 0 && (
              <button
                type="button"
                onClick={() => onOtherTextChange?.("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7E8272] hover:text-[#292907] p-0.5 cursor-pointer"
                title="Clear input"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-3 max-w-lg mx-auto pt-1">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 rounded-[42px] h-11 font-manrope font-bold text-[#292907] dark:text-[#ece9dd] border-[#babab4] dark:border-[#333a2e] hover:bg-[#e9e9e9] dark:hover:bg-[#252e20] bg-transparent cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 mr-1.5" />
          {t("studentOnboarding.common.back")}
        </Button>
        <Button
          onClick={onNext}
          className="flex-1 rounded-[42px] h-11 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90 cursor-pointer shadow-xs"
        >
          {t("studentOnboarding.common.continue")}
          <ChevronRight className="w-4 h-4 ml-1.5" />
        </Button>
      </div>
    </div>
  );
}
