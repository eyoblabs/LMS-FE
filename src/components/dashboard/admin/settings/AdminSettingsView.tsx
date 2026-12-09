"use client";

import React, { useEffect } from "react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useAdminSettingsStore } from "@/stores/admin/useAdminSettingsStore";
import { useI18n } from "@/i18n";
import { PortalDisplaySettingsCard } from "@/components/shared/PortalDisplaySettingsCard";
import { AdminSettingsTab } from "@/types/admin";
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
  const { t } = useI18n();
  const {
    currentSettingsTab,
    currentSubItem,
    setSettingsTab,
    isSimpleMode,
    toggleSimpleMode,
    isLargeText,
    toggleLargeText,
  } = useAdminUIStore();
  const { settings, isLoading, fetchSettings } = useAdminSettingsStore();

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  useEffect(() => {
    const validTabs: AdminSettingsTab[] = [
      "organization",
      "languages",
      "branding",
      "security",
      "storage",
      "integrations",
      "certificates",
    ];
    if (currentSubItem && validTabs.includes(currentSubItem as AdminSettingsTab)) {
      if (currentSettingsTab !== currentSubItem) {
        setSettingsTab(currentSubItem as AdminSettingsTab);
      }
    }
  }, [currentSubItem, currentSettingsTab, setSettingsTab]);

  const activeTab = currentSettingsTab || "organization";

  const titleMap: Record<string, string> = {
    organization: "Organization",
    languages: "Languages",
    branding: "Branding",
    security: "Security",
    storage: "Storage",
    integrations: "Integrations",
    certificates: "Certificate Templates",
  };

  const title = titleMap[activeTab] || "Organization";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
      </div>

      {/* Portal Display Mode Switcher */}
      <PortalDisplaySettingsCard
        isSimpleMode={isSimpleMode}
        onToggleSimpleMode={toggleSimpleMode}
        isLargeText={isLargeText}
        onToggleLargeText={toggleLargeText}
        description={t("simplePortal.settingsModeCardDesc")}
      />

      <div className="flex flex-col md:flex-row gap-6 items-start">
        <SettingsTabsNav />
        {isLoading || !settings ? (
          <SettingsSubViewSkeleton />
        ) : (
          <>
            {activeTab === "organization" && (
              <OrganizationSettingsForm
                key={`org-${JSON.stringify(settings.organization)}`}
                initial={settings.organization}
              />
            )}
            {activeTab === "storage" && (
              <StorageSettingsForm
                key={`storage-${JSON.stringify(settings.storage)}`}
                initial={settings.storage}
              />
            )}
            {activeTab === "branding" && (
              <BrandingSettingsForm
                key={`branding-${JSON.stringify(settings.branding)}`}
                initial={settings.branding}
              />
            )}
            {activeTab === "integrations" && (
              <IntegrationsSettingsForm
                key={`integrations-${JSON.stringify(settings.integrations)}`}
                initial={settings.integrations}
              />
            )}
            {activeTab === "certificates" && (
              <CertificatesSettingsForm
                key={`certificates-${JSON.stringify(settings.certificates)}`}
                initial={settings.certificates}
              />
            )}
            {activeTab === "languages" && (
              <LanguagesSettingsForm
                key={`languages-${JSON.stringify(settings.languages)}`}
                initial={settings.languages}
              />
            )}
            {activeTab === "security" && (
              <SecuritySettingsForm
                key={`security-${JSON.stringify(settings.security)}`}
                initial={settings.security}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
