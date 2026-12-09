"use client";

import React from "react";
import { GemgamiSidebar } from "@/components/dashboard/gemgami/sidebar/GemgamiSidebar";
import { GemgamiTopNav } from "@/components/dashboard/gemgami/topbar/GemgamiTopNav";
import { GemgamiNotificationsSocketBridge } from "@/components/dashboard/gemgami/GemgamiNotificationsSocketBridge";
import { ConnectionStatusBanner } from "@/components/shared/ConnectionStatusBanner";
import { useGemgamiUIStore } from "@/stores/gemgami/useGemgamiUIStore";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import { cn } from "@/lib/utils";

const GEMGAMI_ALLOWED_ROLES = ["committee", "gemgami"] as const;

export default function GemgamiPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { ready, allowed } = useRoleGuard(GEMGAMI_ALLOWED_ROLES);
  const isLargeText = useGemgamiUIStore((s) => s.isLargeText);

  if (!ready || !allowed) {
    return (
      <div
        className={cn(
          "portal-shell h-screen w-full flex overflow-hidden bg-[#F8F7F0] dark:bg-[#141810] text-[#1E231B] dark:text-[#E8ECE2] transition-colors",
          isLargeText && "elder-large-text"
        )}
      >
        <GemgamiSidebar />
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
          <GemgamiTopNav />
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-350 w-full mx-auto">
            <div className="h-48 rounded-2xl bg-white/60 dark:bg-[#1A2318]/60 animate-pulse border border-[#E8E6DC] dark:border-[#2A2F22]" />
          </main>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "portal-shell h-screen w-full flex overflow-hidden bg-[#F8F7F0] dark:bg-[#141810] text-[#1E231B] dark:text-[#E8ECE2] transition-colors",
        isLargeText && "elder-large-text"
      )}
    >
      <ConnectionStatusBanner />
      <GemgamiNotificationsSocketBridge />
      <GemgamiSidebar />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <GemgamiTopNav />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-350 w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
