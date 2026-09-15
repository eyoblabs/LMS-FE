"use client";

import React from "react";
import { useI18n } from "@/i18n";
import { AiAccessRequestButton } from "../ai/AiAccessRequestButton";

interface SettingsTabContentProps {
  notifications: {
    submissions: boolean;
    reviews: boolean;
    reminders: boolean;
    messages: boolean;
    digest: boolean;
  };
  toggleNotif: (key: keyof SettingsTabContentProps["notifications"]) => void;
  lang: "English" | "አማርኛ";
  setLang: (lang: "English" | "አማርኛ") => void;
}

export function SettingsTabContent({
  notifications,
  toggleNotif,
  lang,
  setLang,
}: SettingsTabContentProps) {
  const { t } = useI18n();

  const permissionsList = [
    { label: "settings.permCreateEditCourses", status: "settings.permAllowed", type: "allowed" as const },
    { label: "settings.permManageModulesLessons", status: "settings.permAllowed", type: "allowed" as const },
    { label: "settings.permGradeAssignmentsQuizzes", status: "settings.permAllowed", type: "allowed" as const },
    { label: "settings.permScheduleLiveClasses", status: "settings.permAllowed", type: "allowed" as const },
    { label: "settings.permMessageModerateStudents", status: "settings.permAllowed", type: "allowed" as const },
    { label: "settings.permSubmitCoursesForReview", status: "settings.permAllowed", type: "allowed" as const },
    {
      label: "settings.permPublishDirectly",
      status: "settings.permRestrictedGemgamiApproval",
      type: "restricted" as const,
    },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Notifications */}
      <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-4 shadow-xs">
        <h3 className="text-sm font-bold font-bricolage text-[#292907]">{t("settings.notificationPreferences")}</h3>
        <div className="space-y-3">
          {([
            { key: "submissions", label: "settings.notificationSubmissions" },
            { key: "reviews", label: "settings.notificationReviews" },
            { key: "reminders", label: "settings.notificationReminders" },
            { key: "messages", label: "settings.notificationMessages" },
            { key: "digest", label: "settings.notificationDigest" },
          ] as const).map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between text-xs font-medium text-[#38452E] cursor-pointer"
            >
              <span>{t(item.label)}</span>
              <input
                type="checkbox"
                checked={notifications[item.key as keyof typeof notifications]}
                onChange={() => toggleNotif(item.key as keyof typeof notifications)}
                className="w-4 h-4 accent-[#30402C] cursor-pointer"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Language */}
      <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-3 shadow-xs">
        <h3 className="text-sm font-bold font-bricolage text-[#292907]">{t("settings.displayLanguage")}</h3>
        <div className="flex gap-3">
          {(["English", "አማርኛ"] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${lang === l
                  ? "bg-[#30402C] text-white border-[#30402C]"
                  : "bg-white text-[#565950] border-[#E8E6DC] hover:bg-[#F6F7F0]"
                }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* AI Access */}
      <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-3 shadow-xs">
        <h3 className="text-sm font-bold font-bricolage text-[#292907]">{t("settings.aiAccess")}</h3>
        <AiAccessRequestButton variant="banner" />
      </div>

      {/* Permissions */}
      <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-3 shadow-xs">
        <h3 className="text-sm font-bold font-bricolage text-[#292907]">{t("settings.roleAndPermissions")}</h3>
        <div className="space-y-2">
          {permissionsList.map((perm) => (
            <div
              key={perm.label}
              className="flex items-center justify-between py-2 border-b border-[#F2F1EA] last:border-0 text-xs"
            >
              <span className="text-[#565950] font-medium">{t(perm.label)}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${perm.type === "allowed"
                    ? "bg-[#E0ECD7] text-[#477337]"
                    : "bg-[#F6E9C6] text-[#916818]"
                  }`}
              >
                {t(perm.status)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
