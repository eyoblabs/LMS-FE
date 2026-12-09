"use client";

import React from "react";
import { AdminSettingsTab } from "@/types/admin";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { cn } from "@/lib/utils";

interface TabConfig {
  id: AdminSettingsTab;
  label: string;
  technical?: boolean;
}

const SETTINGS_TABS: TabConfig[] = [
  { id: "organization", label: "Organization" },
  { id: "languages", label: "Languages" },
  { id: "branding", label: "Branding" },
  { id: "certificates", label: "Certificate Templates" },
  { id: "security", label: "Security", technical: true },
  { id: "storage", label: "Storage", technical: true },
  { id: "integrations", label: "Integrations", technical: true },
];

export function SettingsTabsNav() {
  const { currentSettingsTab, setSettingsTab, isSimpleMode } = useAdminUIStore();

  const handleTabClick = (tabId: AdminSettingsTab) => {
    setSettingsTab(tabId);
    window.history.pushState(null, "", `/dashboard/admin/settings/${tabId}`);
  };

  const activeTab = currentSettingsTab || "organization";
  const visibleTabs = SETTINGS_TABS.filter(
    (tab) => !isSimpleMode || !tab.technical || activeTab === tab.id
  );

  return (
    <nav className="w-full md:w-56 bg-white dark:bg-[#1C2318] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] p-2 space-y-1 self-start shadow-sm">
      {visibleTabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleTabClick(tab.id)}
            className={cn(
              "w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-medium font-manrope transition-all select-none cursor-pointer",
              isActive
                ? "bg-[#E2EBDC] dark:bg-[#2E3C27] text-[#1E2D1E] dark:text-[#ECE9DD] font-semibold shadow-xs"
                : "text-[#596152] dark:text-[#A8AB9D] hover:bg-[#F2F5EF] dark:hover:bg-[#242B1F] hover:text-[#1E2D1E] dark:hover:text-[#ECE9DD]"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
