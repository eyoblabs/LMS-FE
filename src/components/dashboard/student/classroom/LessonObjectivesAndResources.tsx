"use client";

import React from "react";
import { useI18n } from "@/i18n";
import { LessonResources, LessonResourceItem } from "./LessonResources";

interface Props {
  objectives: string[];
  resources: LessonResourceItem[];
}

export function LessonObjectivesAndResources({ objectives, resources }: Props) {
  const { t } = useI18n();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      {/* Left: Learning Objectives */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-3 min-h-[160px]">
        <h2 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
          {t("studentClassroom.objectivesTitle")}
        </h2>

        {objectives.length === 0 ? (
          <p className="text-xs text-[#7E8575] dark:text-[#9DA494]">
            {t("studentClassroom.noObjectives")}
          </p>
        ) : (
          <ul className="space-y-2 text-xs text-[#6E7566] dark:text-[#A3AA9A] list-disc list-inside leading-relaxed">
            {objectives.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Right: Resources */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-3 min-h-[160px]">
        <h2 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
          {t("studentClassroom.resourcesTitle")}
        </h2>

        <LessonResources items={resources} />
      </div>
    </div>
  );
}
