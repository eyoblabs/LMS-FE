"use client";

import React from "react";
import { Mail, Phone, Calendar, BookOpen, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { AdminTeacherUser } from "@/types/admin/teacher";
import { useI18n, INTL_LOCALE } from "@/i18n";
import type { TranslationKey } from "@/i18n";

export type TeacherDrawerTab = "Overview" | "Details" | "Account";

/** The six AI Suite modules are fixed product copy, not teacher-supplied data. */
const AI_FEATURE_KEYS: TranslationKey[] = [
  "adminTeachers.account.features.ragKnowledge",
  "adminTeachers.account.features.quizGenerator",
  "adminTeachers.account.features.trilingualDrafting",
  "adminTeachers.account.features.coursePack",
  "adminTeachers.account.features.biranaOcr",
  "adminTeachers.account.features.voiceTts",
];

interface AdminTeacherDrawerTabsProps {
  activeTab: TeacherDrawerTab;
  teacher: AdminTeacherUser;
}

export function AdminTeacherDrawerTabs({ activeTab, teacher }: AdminTeacherDrawerTabsProps) {
  const { t, language } = useI18n();

  if (activeTab === "Overview") {
    return (
      <div className="space-y-4 text-xs font-manrope">
        <div className="bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#7A8272] uppercase tracking-wider block">
              {t("adminTeachers.overview.ordinationTitle")}
            </span>
            <span className="font-bold text-[#916A19] dark:text-[#E4BA60]">
              {teacher.ordinationTitle || t("adminTeachers.overview.noneSpecified")}
            </span>
          </div>
          <p className="text-[#424A3B] dark:text-[#CAD3C0] text-xs leading-relaxed italic">
            {teacher.bio || t("adminTeachers.overview.noBio")}
          </p>
        </div>

        <div className="space-y-2">
          <h5 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-[#30402C] dark:text-[#88A87D]" />
            {t("adminTeachers.overview.subjects")}
          </h5>
          <div className="flex flex-wrap gap-1.5">
            {teacher.subjectsTaught?.length ? (
              teacher.subjectsTaught.map((subj, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F0EFE6] dark:bg-[#2A3525] text-[#293B27] dark:text-[#D5E0CC]">
                  {subj}
                </span>
              ))
            ) : (
              <span className="text-xs text-[#7A8272]">
                {t("adminTeachers.overview.generalCurriculum")}
              </span>
            )}
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <h5 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#30402C] dark:text-[#88A87D]" />
            {t("adminTeachers.overview.weeklyAvailability")}
          </h5>
          <div className="flex flex-wrap gap-1.5">
            {teacher.weeklyAvailability?.length ? (
              teacher.weeklyAvailability.map((slot, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded-md text-[11px] bg-[#E8E6DC] dark:bg-[#252E20] text-[#424A3B] dark:text-[#CAD3C0]">
                  {slot}
                </span>
              ))
            ) : (
              <span className="text-xs text-[#7A8272]">
                {t("adminTeachers.overview.flexibleNotSpecified")}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === "Details") {
    return (
      <div className="space-y-2.5 text-xs font-manrope">
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Mail className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">{t("adminTeachers.details.email")}:</span>
          <span className="font-semibold ml-auto truncate">{teacher.email}</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Phone className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">{t("adminTeachers.details.phone")}:</span>
          <span className="font-semibold ml-auto">{teacher.phone || t("adminTeachers.details.notProvided")}</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Calendar className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">{t("adminTeachers.details.registered")}:</span>
          <span className="font-semibold ml-auto">
            {new Date(teacher.createdAt).toLocaleDateString(INTL_LOCALE[language])}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 text-xs font-manrope">
      <div className="p-3.5 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] flex items-center justify-between">
        <div>
          <b className="block text-[#1E281C] dark:text-[#ECE9DD]">
            {t("adminTeachers.account.accreditationStatus")}
          </b>
          <span className="text-[11px] text-[#7A8272] dark:text-[#9DA694]">
            {teacher.isApprovedTeacher
              ? t("adminTeachers.account.authorizedToTeach")
              : t("adminTeachers.account.pendingApproval")}
          </span>
        </div>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
          teacher.isApprovedTeacher ? "bg-[#E6F3E6] text-[#285E2B]" : "bg-[#FEF5E7] text-[#B87A14]"
        }`}>
          <ShieldCheck className="w-3 h-3" />
          {teacher.isApprovedTeacher
            ? t("adminTeachers.account.approved")
            : t("adminTeachers.account.pending")}
        </span>
      </div>

      <div className="p-3.5 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] space-y-2.5">
        <div className="flex items-center justify-between">
          <div>
            <b className="block text-[#1E281C] dark:text-[#ECE9DD]">
              {t("adminTeachers.account.aiSuiteTitle")}
            </b>
            <span className="text-[11px] text-[#7A8272] dark:text-[#9DA694]">
              {teacher.isAiApproved
                ? t("adminTeachers.account.aiAllUnlocked")
                : teacher.aiAccessRequestedAt
                  ? t("adminTeachers.account.aiRequestedOn", {
                      date: new Date(teacher.aiAccessRequestedAt).toLocaleDateString(
                        INTL_LOCALE[language]
                      ),
                    })
                  : t("adminTeachers.account.aiNotRequested")}
            </span>
          </div>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
            teacher.isAiApproved
              ? "bg-[#E6F3E6] text-[#285E2B]"
              : teacher.aiAccessRequestedAt
                ? "bg-[#FFF4D6] text-[#A9710E]"
                : "bg-[#F0EFE6] text-[#7A8272]"
          }`}>
            <Sparkles className="w-3 h-3" />
            {teacher.isAiApproved
              ? t("adminTeachers.account.aiAllUnlockedBadge")
              : teacher.aiAccessRequestedAt
                ? t("adminTeachers.account.aiRequestedBadge")
                : t("adminTeachers.account.aiLockedBadge")}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-1.5 pt-2 border-t border-[#E8E6DC]/70 dark:border-[#2D3A27]">
          {AI_FEATURE_KEYS.map((feat) => (
            <div key={feat} className="flex items-center justify-between text-[11px] py-0.5">
              <span className="text-[#424A3B] dark:text-[#CAD3C0]">{t(feat)}</span>
              <span className={`font-bold text-[10px] ${teacher.isAiApproved ? "text-[#285E2B] dark:text-[#94E098]" : "text-[#8A6D1F] dark:text-[#D9A441]"}`}>
                {teacher.isAiApproved
                  ? t("adminTeachers.account.aiEnabled")
                  : t("adminTeachers.account.aiRequiresApproval")}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] flex items-center justify-between">
        <div>
          <b className="block text-[#1E281C] dark:text-[#ECE9DD]">
            {t("adminTeachers.account.accountStatus")}
          </b>
          <span className="text-[11px] text-[#7A8272] dark:text-[#9DA694]">
            {teacher.isActive
              ? t("adminTeachers.account.accountActive")
              : t("adminTeachers.account.accountSuspended")}
          </span>
        </div>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
          teacher.isActive ? "bg-[#E6F3E6] text-[#285E2B]" : "bg-[#FDECEC] text-[#A62828]"
        }`}>
          {teacher.isActive
            ? t("adminTeachers.account.active")
            : t("adminTeachers.account.suspended")}
        </span>
      </div>
    </div>
  );
}
