"use client";

import React from "react";
import Image from "next/image";
import Confetti from "react-confetti";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useI18n } from "@/i18n";

interface CompleteStepProps {
  role: "student" | "teacher" | "admin" | null;
  firstName: string;
  lastName: string;
  interestsCount: number;
  dailyTarget: number;
  isLoading: boolean;
  windowWidth: number;
  windowHeight: number;
  onComplete: () => void;
}

export function CompleteStep({
  role,
  firstName,
  lastName,
  interestsCount,
  dailyTarget,
  isLoading,
  windowWidth,
  windowHeight,
  onComplete,
}: CompleteStepProps) {
  const { t } = useI18n();
  return (
    <>
      <Confetti width={windowWidth} height={windowHeight} numberOfPieces={300} recycle={false} />
      <div className="space-y-8 animate-in fade-in duration-500 text-center relative z-20">
        <div className="space-y-4">
          <div className="w-24 h-24 mx-auto flex items-center justify-center bg-[#faf8f2] dark:bg-[#1e2318] rounded-full">
            <Image
              src="/icons/icons8-verified-account-transparent.gif"
              alt={t("studentOnboarding.complete.imageAlt")}
              width={80}
              height={80}
              unoptimized
              className="object-contain mix-blend-multiply dark:mix-blend-screen"
            />
          </div>
          <h1 className="text-4xl font-bricolage font-bold text-[#292907] dark:text-[#ece9dd]">{t("studentOnboarding.complete.title")}</h1>
          <p className="text-lg font-manrope text-[#575757] dark:text-[#c9ccbb] max-w-md mx-auto">
            {role === "teacher"
              ? t("studentOnboarding.complete.subtitleTeacher")
              : t("studentOnboarding.complete.subtitleReady")}
          </p>
        </div>

        <Card className="p-8 border-[#e9e9e9] bg-white shadow-sm space-y-4 dark:border-[#2a3624] dark:bg-[#1e2318]">
          <div className="space-y-2 text-left">
            <p className="text-sm font-manrope font-medium text-[#575757] dark:text-[#a0a597]">{t("studentOnboarding.complete.summaryTitle")}</p>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="p-3 rounded-lg bg-[#f5f5f0] border border-[#e9e9e9] dark:bg-[#151c12] dark:border-[#2a3624]">
                <p className="text-xs font-manrope text-[#575757] dark:text-[#a0a597] mb-1">{t("studentOnboarding.complete.roleLabel")}</p>
                <p className="font-semibold text-[#292907] dark:text-[#ece9dd] capitalize">{role}</p>
              </div>
              <div className="p-3 rounded-lg bg-[#f5f5f0] border border-[#e9e9e9] dark:bg-[#151c12] dark:border-[#2a3624]">
                <p className="text-xs font-manrope text-[#575757] dark:text-[#a0a597] mb-1">{t("studentOnboarding.complete.nameLabel")}</p>
                <p className="font-semibold text-[#292907] dark:text-[#ece9dd]">
                  {firstName} {lastName}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-[#f5f5f0] border border-[#e9e9e9] dark:bg-[#151c12] dark:border-[#2a3624]">
                <p className="text-xs font-manrope text-[#575757] dark:text-[#a0a597] mb-1">
                  {role === "teacher" ? t("studentOnboarding.complete.subjectsLabel") : t("studentOnboarding.complete.interestsLabel")}
                </p>
                <p className="font-semibold text-[#292907] dark:text-[#ece9dd]">
                  {t("studentOnboarding.complete.selectedCount", { count: interestsCount })}
                </p>
              </div>
              {role !== "teacher" && (
                <div className="p-3 rounded-lg bg-[#f5f5f0] border border-[#e9e9e9] dark:bg-[#151c12] dark:border-[#2a3624]">
                  <p className="text-xs font-manrope text-[#575757] dark:text-[#a0a597] mb-1">{t("studentOnboarding.complete.dailyTargetLabel")}</p>
                  <p className="font-semibold text-[#292907] dark:text-[#ece9dd]">{t("studentCommon.minutesShort", { n: dailyTarget })}</p>
                </div>
              )}
            </div>
          </div>
        </Card>

        <Button
          onClick={onComplete}
          disabled={isLoading}
          className="w-full rounded-[42px] bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90 h-14 text-lg cursor-pointer"
        >
          {isLoading ? <Spinner className="mr-2" /> : t("studentOnboarding.complete.goToDashboard")}
        </Button>
      </div>
    </>
  );
}
