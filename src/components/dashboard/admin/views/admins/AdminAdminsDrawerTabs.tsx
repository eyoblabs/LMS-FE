"use client";

import React from "react";
import { Mail, Phone, Calendar, ShieldCheck, KeyRound } from "lucide-react";
import { AdminPortalUser } from "@/types/admin/adminUser";
import { useI18n, INTL_LOCALE } from "@/i18n";
import type { TranslationKey } from "@/i18n";

export type AdminDrawerTab = "Overview" | "Details" | "Security";

interface AdminAdminsDrawerTabsProps {
  activeTab: AdminDrawerTab;
  adminUser: AdminPortalUser;
}

/** Capability chips are stable identifiers; only their labels are translated. */
const CAPABILITY_KEYS: TranslationKey[] = [
  "adminAdmins.overview.capabilityUserGovernance",
  "adminAdmins.overview.capabilityCourseOversight",
  "adminAdmins.overview.capabilitySystemAudits",
  "adminAdmins.overview.capabilityNotifications",
];

export function AdminAdminsDrawerTabs({ activeTab, adminUser }: AdminAdminsDrawerTabsProps) {
  const { t, language } = useI18n();

  if (activeTab === "Overview") {
    return (
      <div className="space-y-4 text-xs font-manrope">
        <div className="bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] rounded-xl p-4 space-y-2">
          <span className="text-[10px] font-bold text-[#7A8272] uppercase tracking-wider block">
            {t("adminAdmins.overview.roleLabel")}
          </span>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-[#20291C] dark:text-[#ECE9DD]">
              {adminUser.isSuperuser
                ? t("adminAdmins.overview.superAdministrator")
                : t("adminAdmins.overview.platformAdministrator")}
            </span>
          </div>
          <p className="text-[#424A3B] dark:text-[#CAD3C0] text-xs leading-relaxed">
            {adminUser.isSuperuser
              ? t("adminAdmins.overview.superDescription")
              : t("adminAdmins.overview.standardDescription")}
          </p>
        </div>

        <div className="space-y-2">
          <h5 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#30402C] dark:text-[#88A87D]" />
            {t("adminAdmins.overview.capabilities")}
          </h5>
          <div className="flex flex-wrap gap-1.5">
            {CAPABILITY_KEYS.map((cap, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F0EFE6] dark:bg-[#2A3525] text-[#293B27] dark:text-[#D5E0CC]">
                {t(cap)}
              </span>
            ))}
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
          <span className="text-[#7A8272]">{t("adminAdmins.details.email")}:</span>
          <span className="font-semibold ml-auto truncate">{adminUser.email}</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Phone className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">{t("adminAdmins.details.phone")}:</span>
          <span className="font-semibold ml-auto">{adminUser.phone || t("adminAdmins.details.notProvided")}</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27]">
          <Calendar className="w-4 h-4 text-[#7A8272]" />
          <span className="text-[#7A8272]">{t("adminAdmins.details.provisioned")}:</span>
          <span className="font-semibold ml-auto">
            {new Date(adminUser.createdAt).toLocaleDateString(INTL_LOCALE[language])}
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
            {t("adminAdmins.security.clearance")}
          </b>
          <span className="text-[11px] text-[#7A8272] dark:text-[#9DA694]">
            {adminUser.isSuperuser
              ? t("adminAdmins.security.rootPrivileges")
              : t("adminAdmins.security.staffClearance")}
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E8E6DC] text-[#292907] flex items-center gap-1">
          <KeyRound className="w-3 h-3" />
          {adminUser.isSuperuser ? t("adminAdmins.security.root") : t("adminAdmins.security.staff")}
        </span>
      </div>

      <div className="p-3.5 rounded-xl bg-[#FAFBF5] dark:bg-[#20291D] border border-[#E8E6DC] dark:border-[#2D3A27] flex items-center justify-between">
        <div>
          <b className="block text-[#1E281C] dark:text-[#ECE9DD]">
            {t("adminAdmins.security.accountStatus")}
          </b>
          <span className="text-[11px] text-[#7A8272] dark:text-[#9DA694]">
            {adminUser.isActive
              ? t("adminAdmins.security.authorizedAccess")
              : t("adminAdmins.security.accessRevoked")}
          </span>
        </div>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
          adminUser.isActive ? "bg-[#E6F3E6] text-[#285E2B]" : "bg-[#FDECEC] text-[#A62828]"
        }`}>
          {adminUser.isActive
            ? t("adminAdmins.security.active")
            : t("adminAdmins.security.suspended")}
        </span>
      </div>
    </div>
  );
}
