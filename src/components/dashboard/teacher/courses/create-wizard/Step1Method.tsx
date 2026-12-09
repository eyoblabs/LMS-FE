"use client";

import { BookOpen, Users } from "lucide-react";
import { useI18n } from "@/i18n";

interface Step1MethodProps {
  value: "self-service" | "assisted";
  onChange: (val: "self-service" | "assisted") => void;
  isSimpleMode?: boolean;
}

export function Step1Method({ value, onChange, isSimpleMode = false }: Step1MethodProps) {
  const { t } = useI18n();
  return (
    <div className="space-y-4">
      <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] font-medium leading-relaxed">
        {t("courseCreation.methodTitle")}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Card 1: Self-Service */}
        <div
          onClick={() => onChange("self-service")}
          className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${value === "self-service"
              ? "border-[#7C976A] bg-[#EFF4EA] dark:bg-[#1E281A] dark:border-[#526F47] shadow-xs"
              : "border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#182015] hover:border-[#C9D1B9] dark:hover:border-[#3D5237]"
            }`}
        >
          <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] dark:bg-[#2A2312] text-[#D9A441] border border-[#F5E4B3] dark:border-[#423416] flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm font-bricolage text-[#292907] dark:text-[#F8F7F0]">
              {t("courseCreation.selfServiceTitle")}
            </h3>
            <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] font-medium leading-relaxed mt-1.5">
              {t("courseCreation.selfServiceDesc")}
            </p>
          </div>
        </div>

        {/* Card 2: Assisted */}
        <div
          onClick={() => onChange("assisted")}
          className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${value === "assisted"
              ? "border-[#7C976A] bg-[#EFF4EA] dark:bg-[#1E281A] dark:border-[#526F47] shadow-xs"
              : "border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#182015] hover:border-[#C9D1B9] dark:hover:border-[#3D5237]"
            }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] dark:bg-[#2A2312] text-[#D9A441] border border-[#F5E4B3] dark:border-[#423416] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            {isSimpleMode && (
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#30402C] text-white">
                {t("simpleTeacherToday.recommendedSimpleBadge")}
              </span>
            )}
          </div>
          <div>
            <h3 className="font-bold text-sm font-bricolage text-[#292907] dark:text-[#F8F7F0]">
              {t("courseCreation.assistedTitle")}
            </h3>
            <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] font-medium leading-relaxed mt-1.5">
              {t("courseCreation.assistedDesc")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
