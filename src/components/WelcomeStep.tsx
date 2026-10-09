"use client";

import React from "react";
import { BookOpen, GraduationCap, Compass, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";

interface WelcomeStepProps {
  userName?: string;
  onStart: () => void;
}

export function WelcomeStep({ userName, onStart }: WelcomeStepProps) {
  const { t } = useI18n();
  const displayName = userName ? userName.trim().split(" ")[0] : "";

  const highlights = [
    {
      icon: BookOpen,
      title: t("studentOnboarding.welcome.highlight1Title"),
      subtitle: t("studentOnboarding.welcome.highlight1Subtitle"),
      desc: t("studentOnboarding.welcome.highlight1Desc"),
    },
    {
      icon: GraduationCap,
      title: t("studentOnboarding.welcome.highlight2Title"),
      subtitle: t("studentOnboarding.welcome.highlight2Subtitle"),
      desc: t("studentOnboarding.welcome.highlight2Desc"),
    },
    {
      icon: Compass,
      title: t("studentOnboarding.welcome.highlight3Title"),
      subtitle: t("studentOnboarding.welcome.highlight3Subtitle"),
      desc: t("studentOnboarding.welcome.highlight3Desc"),
    },
  ];

  return (
    <div className="flex flex-col justify-between h-full space-y-4 animate-in fade-in duration-300">
      {/* Header */}
      <div className="space-y-1.5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F0E4] dark:bg-[#273322] text-[#805B10] dark:text-[#E6B85C] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
          <span>{t("studentOnboarding.welcome.badge")}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bricolage font-bold text-[#292907] dark:text-[#ECE9DD] leading-tight">
          {displayName ? (
            <>
              {t("studentOnboarding.welcome.greetingNamedPrefix")}{" "}
              <span className="text-[#966E1D] dark:text-[#E6B85C]">{displayName}</span>
              {t("studentOnboarding.welcome.greetingNamedSuffix")}
            </>
          ) : (
            <>{t("studentOnboarding.welcome.greeting")}</>
          )}
        </h1>

        <p className="font-manrope text-xs sm:text-sm text-[#61665A] dark:text-[#9DA694] leading-relaxed">
          {t("studentOnboarding.welcome.subtitle")}
        </p>
      </div>

      {/* Highlights Pillars */}
      <div className="space-y-2.5 py-1">
        {highlights.map(({ icon: Icon, title, subtitle, desc }) => (
          <div
            key={title}
            className="flex items-start gap-3 p-2.5 sm:p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#222C1E] border border-[#ECE8DC] dark:border-[#2D3A26] transition-colors hover:border-[#D9A441]/40"
          >
            <div className="w-8 h-8 rounded-lg bg-[#EFEAD8] dark:bg-[#2C3827] flex items-center justify-center text-[#30402C] dark:text-[#A9DEA5] shrink-0 mt-0.5">
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-bricolage font-bold text-xs sm:text-sm text-[#292907] dark:text-[#ECE9DD] truncate">
                  {title}
                </h3>
                <span className="text-[10px] font-medium text-[#8F8A7D] dark:text-[#889481] shrink-0">
                  {subtitle}
                </span>
              </div>
              <p className="font-manrope text-[11px] sm:text-xs text-[#6F7567] dark:text-[#9DA694] leading-relaxed mt-0.5">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div className="space-y-2 pt-1">
        <Button
          onClick={onStart}
          className="w-full rounded-[42px] bg-[#30402C] hover:bg-[#3D5238] active:scale-[0.99] text-white font-manrope font-semibold h-11 sm:h-12 text-sm sm:text-base flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer transition-all hover:scale-[1.008] border border-[#485C42]"
        >
          <span>{t("studentOnboarding.welcome.start")}</span>
          <ArrowRight className="w-4 h-4 ml-0.5" />
        </Button>
        <p className="text-center font-manrope text-[11px] text-[#82867B] dark:text-[#8D9686]">
          {t("studentOnboarding.welcome.stepNote")}
        </p>
      </div>
    </div>
  );
}
