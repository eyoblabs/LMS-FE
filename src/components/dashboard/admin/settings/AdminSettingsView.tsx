"use client";

import React, { useEffect } from "react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useAdminSettingsStore } from "@/stores/admin/useAdminSettingsStore";
import { SettingsTabsNav } from "./SettingsTabsNav";
import { SettingsSubViewSkeleton } from "./SettingsSubViewSkeleton";
import { SecuritySettingsForm } from "./SecuritySettingsForm";
import { OrganizationSettingsForm } from "./OrganizationSettingsForm";
import { StorageSettingsForm } from "./StorageSettingsForm";
import { BrandingSettingsForm } from "./BrandingSettingsForm";
import { IntegrationsSettingsForm } from "./IntegrationsSettingsForm";
import { CertificatesSettingsForm } from "./CertificatesSettingsForm";
import { LanguagesSettingsForm } from "./LanguagesSettingsForm";

export function AdminSettingsView() {
  const { currentSettingsTab } = useAdminUIStore();
  const { settings, isLoading, fetchSettings } = useAdminSettingsStore();

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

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
        <h1 className="text-2xl font-bold text-[#1B281B] dark:text-[#ECE9DD] font-bricolage mt-1">
          {title}
        </h1>
        <p className="text-xs text-[#6A7565] dark:text-[#A6A89B] font-manrope mt-0.5">
          Manage and govern your platform&apos;s {title.toLowerCase()}.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        <SettingsTabsNav />
        {isLoading || !settings ? (
          <SettingsSubViewSkeleton />
        ) : (
          <>
            {currentSettingsTab === "organization" && <OrganizationSettingsForm initial={settings.organization} />}
            {currentSettingsTab === "storage" && <StorageSettingsForm initial={settings.storage} />}
            {currentSettingsTab === "branding" && <BrandingSettingsForm initial={settings.branding} />}
            {currentSettingsTab === "integrations" && <IntegrationsSettingsForm initial={settings.integrations} />}
            {currentSettingsTab === "certificates" && <CertificatesSettingsForm initial={settings.certificates} />}
            {currentSettingsTab === "languages" && <LanguagesSettingsForm />}
            {currentSettingsTab === "security" && <SecuritySettingsForm />}
          </>
        )}
      </div>
    </div>
  );
}
