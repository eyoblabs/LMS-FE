"use client";

import React from "react";
import Image from "next/image";
import { Zap, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { goalOptions } from "@/data/data";
import { useI18n, type TranslationKey } from "@/i18n";

interface GoalsStepProps {
  learningGoals: string[];
  dailyTarget: number;
  onToggleGoal: (id: string) => void;
  onChangeDailyTarget: (val: number) => void;
  onBack: () => void;
  onNext: () => void;
}

const goalOptionKeys: Record<string, { label: TranslationKey; desc: TranslationKey }> = {
  deepen: { label: "studentOnboarding.goals.options.deepenLabel", desc: "studentOnboarding.goals.options.deepenDesc" },
  educate: { label: "studentOnboarding.goals.options.educateLabel", desc: "studentOnboarding.goals.options.educateDesc" },
  teach: { label: "studentOnboarding.goals.options.teachLabel", desc: "studentOnboarding.goals.options.teachDesc" },
  casual: { label: "studentOnboarding.goals.options.casualLabel", desc: "studentOnboarding.goals.options.casualDesc" },
};

export function GoalsStep({
  learningGoals,
  dailyTarget,
  onToggleGoal,
  onChangeDailyTarget,
  onBack,
  onNext,
}: GoalsStepProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-3xl font-bricolage font-bold text-[#292907] dark:text-[#ece9dd]">{t("studentOnboarding.goals.title")}</h1>
        <p className="font-manrope text-[#575757] dark:text-[#a0a597]">{t("studentOnboarding.goals.subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {goalOptions.map(({ id, label, desc }) => {
          const keys = goalOptionKeys[id];
          const displayLabel = keys ? t(keys.label) : label;
          const displayDesc = keys ? t(keys.desc) : desc;
          return (
            <Card
              key={id}
              className={`p-4 cursor-pointer border-2 transition-all duration-300 hover:-translate-y-1 ${
                learningGoals.includes(id)
                  ? "border-[#d9a441] bg-[#faf8f2] dark:bg-[#252e20]"
                  : "border-[#e9e9e9] dark:border-[#2a3624] hover:border-[#d9a441]/50 bg-white dark:bg-[#1e2318]"
              }`}
              onClick={() => onToggleGoal(id)}
            >
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <p className="font-manrope font-medium text-[#292907] dark:text-[#ece9dd]">{displayLabel}</p>
                  <p className="text-sm text-[#575757] dark:text-[#a0a597] font-manrope">{displayDesc}</p>
                </div>
                {learningGoals.includes(id) && (
                  <Image src="/icons/checkmark.svg" alt={t("studentOnboarding.common.selectedAlt")} width={20} height={20} />
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Daily Target */}
      <Card className="p-6 border-[#e9e9e9] dark:border-[#2a3624] bg-white dark:bg-[#1e2318] shadow-sm space-y-4 mt-6">
        <div className="flex items-center gap-2 text-[#292907] dark:text-[#ece9dd]">
          <Zap className="w-5 h-5 text-[#d9a441]" />
          <h3 className="font-semibold font-manrope">{t("studentOnboarding.goals.dailyTitle")}</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="15"
              max="120"
              step="5"
              value={dailyTarget}
              onChange={(e) => onChangeDailyTarget(parseInt(e.target.value) || 0)}
              className="flex-1 h-2 bg-[#e9e9e9] dark:bg-[#2a3624] rounded-lg appearance-none cursor-pointer accent-[#d9a441]"
            />
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="5"
                max="300"
                value={dailyTarget}
                onChange={(e) => onChangeDailyTarget(parseInt(e.target.value) || 0)}
                className="w-16 h-10 px-2 text-lg font-bold font-bricolage text-[#d9a441] text-right bg-transparent border-b-2 border-[#babab4] dark:border-[#333a2e] focus:border-[#d9a441] focus:outline-none"
              />
              <span className="text-lg font-bold font-bricolage text-[#d9a441]">{t("studentOnboarding.goals.minutesUnit")}</span>
            </div>
          </div>
          <p className="text-sm font-manrope text-[#575757] dark:text-[#a0a597]">{t("studentOnboarding.goals.dailySubtitle")}</p>
        </div>
      </Card>

      <div className="flex gap-4">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 rounded-[42px] h-12 font-manrope font-bold text-[#292907] dark:text-[#ece9dd] border-[#babab4] dark:border-[#333a2e] hover:bg-[#e9e9e9] dark:hover:bg-[#252e20] bg-transparent"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          {t("studentOnboarding.common.back")}
        </Button>
        <Button
          onClick={onNext}
          disabled={learningGoals.length === 0 || dailyTarget <= 0}
          className="flex-1 rounded-[42px] h-12 bg-[#d9a441] text-[#292907] font-manrope font-bold hover:bg-[#d9a441]/90"
        >
          {t("studentOnboarding.goals.finish")}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
