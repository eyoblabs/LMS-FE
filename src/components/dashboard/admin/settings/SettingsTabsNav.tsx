"use client";

import React from "react";
import { AdminSettingsTab } from "@/types/admin";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { cn } from "@/lib/utils";

interface TabConfig {
  id: AdminSettingsTab;
  label: string;
}

const SETTINGS_TABS: TabConfig[] = [
  { id: "organization", label: "Organization" },
  { id: "languages", label: "Languages" },
  { id: "branding", label: "Branding" },
  { id: "security", label: "Security" },
  { id: "storage", label: "Storage" },
  { id: "integrations", label: "Integrations" },
  { id: "certificates", label: "Certificate Templates" },
];

export function SettingsTabsNav() {
  const { currentSettingsTab, setSettingsTab } = useAdminUIStore();

  const handleTabClick = (tabId: AdminSettingsTab) => {
    setSettingsTab(tabId);
    window.history.pushState(null, "", `/dashboard/admin/settings/${tabId}`);
  };

  const activeTab = currentSettingsTab || "organization";

  return (
    <nav className="w-full md:w-56 bg-white rounded-xl border border-[#E8E6DC] p-2 space-y-1 self-start shadow-sm">
      {SETTINGS_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabClick(tab.id)}
            className={cn(
              "w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-medium font-manrope transition-all select-none cursor-pointer",
              isActive
                ? "bg-[#E2EBDC] text-[#1E2D1E] font-semibold shadow-xs"
                : "text-[#596152] hover:bg-[#F2F5EF] hover:text-[#1E2D1E]"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
