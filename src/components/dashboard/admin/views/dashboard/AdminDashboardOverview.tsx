"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, FileText } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useAdminAnalyticsStore } from "@/stores/admin/useAdminAnalyticsStore";
import { useI18n, formatStudentDate } from "@/i18n";
import { AdminMetricCards } from "./AdminMetricCards";
import { AdminLiturgicalTodayCard } from "./AdminLiturgicalTodayCard";
import { AdminRevenueChartCard } from "./AdminRevenueChartCard";
import { AdminSystemHealthCard } from "./AdminSystemHealthCard";
import { AdminStorageCard } from "./AdminStorageActivityCards";
import { AdminReferralOverviewCard } from "./AdminReferralOverviewCard";
import { AdminDashboardSkeleton } from "./AdminDashboardSkeleton";
import { CreateAnnouncementModal } from "../../modals/CreateAnnouncementModal";

export function AdminDashboardOverview() {
  const router = useRouter();
  const [isAnnouncementOpen, setIsAnnouncementOpen] = useState(false);
  const [isShimmering, setIsShimmering] = useState(true);
  const { t, language } = useI18n();
  const user = useAuthStore((s) => s.user);
  const displayName =
    user?.name?.split(" ")[0] ||
    (user?.email
      ? user.email.split("@")[0]
      : t("adminShell.adminFallbackName"));
  const { setSection } = useAdminUIStore();
  const { fetchAnalytics, isLoading: analyticsLoading, data: analyticsData } = useAdminAnalyticsStore();

  useEffect(() => {
    fetchAnalytics();
    const timer = setTimeout(() => {
      setIsShimmering(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [fetchAnalytics]);

  if (isShimmering || (analyticsLoading && !analyticsData)) {
    return <AdminDashboardSkeleton />;
  }

  const hour = new Date().getHours();
  const greetingKey =
    hour < 12
      ? "adminDashboard.greetingMorning"
      : hour < 17
        ? "adminDashboard.greetingAfternoon"
        : "adminDashboard.greetingEvening";
  const formattedDate = formatStudentDate(new Date(), language, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).toUpperCase();

  return (
    <div className="space-y-6">
      {/* Top Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-[#7B8573] dark:text-[#A8AB9D] uppercase font-manrope">
            {formattedDate}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD] flex items-center gap-2 mt-0.5">
            {t(greetingKey)}, {displayName}
          </h2>
          <p className="text-xs text-[#7A8272] dark:text-[#A8AB9D] font-manrope">
            {t("adminDashboard.pulseSummary")}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setSection("audit-logs", "all-activities");
              window.history.pushState(null, "", "/dashboard/admin/audit-logs/all-activities");
              router.push("/dashboard/admin/audit-logs/all-activities");
            }}
            className="px-3.5 py-2 bg-white dark:bg-[#182015] border border-[#E0DED4] dark:border-[#283522] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs font-manrope"
          >
            <FileText className="w-3.5 h-3.5 text-[#7B8272] dark:text-[#A4AC9B]" />
            {t("adminDashboard.viewAuditLog")}
          </button>
          <button
            type="button"
            onClick={() => setIsAnnouncementOpen(true)}
            className="px-4 py-2 bg-[#253924] text-white rounded-xl text-xs font-semibold hover:bg-[#1B2B1B] transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs font-manrope"
          >
            <Plus className="w-4 h-4" />
            {t("adminDashboard.newAnnouncement")}
          </button>
        </div>
      </div>

      {/* TODAY IN THE LITURGICAL CALENDAR */}
      <AdminLiturgicalTodayCard />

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

      {/* Acquisition & Referrals Overview Card */}
      <AdminReferralOverviewCard />

      {/* CREATE ANNOUNCEMENT MODAL WITH BACKDROP BLUR */}
      <CreateAnnouncementModal
        open={isAnnouncementOpen}
        onClose={() => setIsAnnouncementOpen(false)}
      />
    </div>
  );
}
