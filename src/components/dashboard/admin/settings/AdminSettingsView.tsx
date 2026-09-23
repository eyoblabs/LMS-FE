"use client";

import React from "react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { SettingsTabsNav } from "./SettingsTabsNav";
import { SecuritySettingsForm } from "./SecuritySettingsForm";

export function AdminSettingsView() {
  const { currentSettingsTab } = useAdminUIStore();

  const titleMap: Record<string, string> = {
    organization: "Organization",
    languages: "Languages",
    branding: "Branding",
    security: "Security",
    storage: "Storage",
    integrations: "Integrations",
    certificates: "Certificate Templates",
  };

  const title = titleMap[currentSettingsTab] || "Security";

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-bold tracking-wider text-[#798574] uppercase font-manrope">
          SUPER ADMIN / {title.toUpperCase()}
        </p>
        <h1 className="text-2xl font-bold text-[#1B281B] font-bricolage mt-1">
          {title}
        </h1>
        <p className="text-xs text-[#6A7565] font-manrope mt-0.5">
          Manage and govern your platform&apos;s {title.toLowerCase()}.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        <SettingsTabsNav />
        {currentSettingsTab === "security" ? (
          <SecuritySettingsForm />
        ) : (
          <div className="flex-1 bg-white rounded-xl border border-[#E8E6DC] p-8 text-center text-xs text-[#707B6C] font-manrope shadow-sm">
            {title} configuration settings will be available here.
          </div>
        )}
      </div>
    </div>
  );
}
