"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface PortalHubTab {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: number;
}

interface PortalHubTabsProps {
  title?: string;
  subtitle?: string;
  tabs: PortalHubTab[];
  activeTab: string;
  onSelectTab: (tabId: string) => void;
}

/**
 * Clean, high-contrast in-page tab header used by consolidated Admin and Teacher hubs
 * so deep nested sidebar menus become obvious, scannable tabs inside a single page.
 */
export function PortalHubTabs({
  title,
  subtitle,
  tabs,
  activeTab,
  onSelectTab,
}: PortalHubTabsProps) {
  return (
    <div className="space-y-3">
      {(title || subtitle) && (
        <div>
          {title && (
            <h1 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-xs sm:text-sm text-[#737669] dark:text-[#A8AB9D] mt-0.5 font-manrope">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div
        role="tablist"
        className="flex flex-wrap items-center gap-2 border-b border-[#E8E6DC] dark:border-[#2A2F22] pb-3"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(tab.id)}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer select-none",
                isActive
                  ? "bg-[#283C25] dark:bg-[#3A4A31] text-white shadow-xs"
                  : "bg-white dark:bg-[#1C2318] text-[#4A5542] dark:text-[#C9CCBB] border border-[#E8E6DC] dark:border-[#2A2F22] hover:bg-[#FAF9F3] dark:hover:bg-[#242B1F]"
              )}
            >
              {Icon && (
                <Icon
                  className={cn(
                    "w-4 h-4 shrink-0",
                    isActive ? "text-[#D9A441]" : "text-[#5A6B52] dark:text-[#93A085]"
                  )}
                />
              )}
              <span>{tab.label}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span
                  className={cn(
                    "px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none",
                    isActive
                      ? "bg-[#D9A441] text-[#1E281C]"
                      : "bg-[#C84B31] text-white"
                  )}
                >
                  {tab.badge > 99 ? "99+" : tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
