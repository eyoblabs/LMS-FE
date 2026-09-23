"use client";

import React from "react";
import { Sparkles, Plus, FileText } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { AdminMetricCards } from "./AdminMetricCards";
import { AdminRevenueChartCard } from "./AdminRevenueChartCard";
import { AdminSystemHealthCard } from "./AdminSystemHealthCard";
import { AdminStorageCard, AdminWorkflowQueueCard } from "./AdminStorageActivityCards";

export function AdminDashboardOverview() {
  const user = useAuthStore((s) => s.user);
  const firstName = user?.name?.split(" ")[0] || "Dawit";
  const { setSection } = useAdminUIStore();

  return (
    <div className="space-y-6">
      {/* Top Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-[#7B8573] uppercase font-manrope">
            THURSDAY · JULY 30, 2026
          </span>
          <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] flex items-center gap-2 mt-0.5">
            Good morning, {firstName}
            <Sparkles className="w-5 h-5 text-[#D9A441]" />
          </h2>
          <p className="text-xs text-[#7A8272] font-manrope">
            Here&apos;s the full platform pulse at a glance.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSection("audit-logs", "all-activities")}
            className="px-3.5 py-2 bg-white border border-[#E0DED4] text-[#292907] rounded-xl text-xs font-semibold hover:bg-black/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs font-manrope"
          >
            <FileText className="w-3.5 h-3.5 text-[#7B8272]" />
            View audit log
          </button>
          <button
            type="button"
            onClick={() => setSection("notifications", "push")}
            className="px-4 py-2 bg-[#253924] text-white rounded-xl text-xs font-semibold hover:bg-[#1B2B1B] transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs font-manrope"
          >
            <Plus className="w-4 h-4" />
            New announcement
          </button>
        </div>
      </div>

      {/* Top 4 Metrics Cards */}
      <AdminMetricCards />

      {/* Middle Grid: Revenue Overview (2/3) + System Health & Storage (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AdminRevenueChartCard />
        </div>
        <div className="space-y-6">
          <AdminSystemHealthCard />
          <AdminStorageCard />
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AdminWorkflowQueueCard />
      </div>
    </div>
  );
}
