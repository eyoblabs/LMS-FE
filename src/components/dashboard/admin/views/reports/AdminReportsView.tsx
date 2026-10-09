"use client";

import React, { useEffect, useState } from "react";
import { useAdminReportsStore } from "@/stores/admin/useAdminReportsStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { ReportsHeader } from "./ReportsHeader";
import { ReportsStatsCards } from "./ReportsStatsCards";
import { StudentReportsView } from "./StudentReportsView";
import { TeacherReportsView } from "./TeacherReportsView";
import { GemgamiReportsView } from "./GemgamiReportsView";
import { FinanceReportsView } from "./FinanceReportsView";
import { PlatformReportsView } from "./PlatformReportsView";
import { LearningAnalyticsView } from "./LearningAnalyticsView";
import { ReferralReportsView } from "./ReferralReportsView";
import { ReportsSubViewSkeleton } from "./ReportsSubViewSkeleton";
import { Users, GraduationCap, Award, DollarSign, Activity, BookOpen, Share2 } from "lucide-react";
import { useI18n } from "@/i18n";

export function AdminReportsView() {
  const { currentSubItem, setSubItem } = useAdminUIStore();
  const { fetchAllReports, isLoading } = useAdminReportsStore();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const activeTab = currentSubItem || "students";
  const { t } = useI18n();

  const loadData = async () => {
    setIsRefreshing(true);
    await fetchAllReports();
    setIsRefreshing(false);
  };

  useEffect(() => {
    fetchAllReports();
  }, [fetchAllReports]);

  const tabs = [
    { id: "students", label: t("adminReports.tabs.students"), icon: Users },
    { id: "teachers", label: t("adminReports.tabs.teachers"), icon: GraduationCap },
    { id: "gemgami", label: t("adminReports.tabs.gemgami"), icon: Award },
    { id: "finance", label: t("adminReports.tabs.finance"), icon: DollarSign },
    { id: "platform", label: t("adminReports.tabs.platform"), icon: Activity },
    { id: "learning-analytics", label: t("adminReports.tabs.learningAnalytics"), icon: BookOpen },
    { id: "referrals", label: t("adminReports.tabs.referrals"), icon: Share2 },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <ReportsHeader onRefresh={loadData} isRefreshing={isRefreshing} />
      <ReportsStatsCards />

      <div className="flex items-center gap-1 border-b border-[#E8E6DC] dark:border-[#2A2F22] overflow-x-auto pb-px">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSubItem(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all shrink-0 ${
                isActive
                  ? "border-[#D9A441] text-[#292907] dark:text-[#ECE9DD]"
                  : "border-transparent text-[#7E8272] hover:text-[#292907] dark:hover:text-[#ECE9DD]"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#D9A441]" : "text-[#7E8272]"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <ReportsSubViewSkeleton />
      ) : (
        <>
          {activeTab === "teachers" && <TeacherReportsView />}
          {activeTab === "gemgami" && <GemgamiReportsView />}
          {activeTab === "finance" && <FinanceReportsView />}
          {activeTab === "platform" && <PlatformReportsView />}
          {activeTab === "learning-analytics" && <LearningAnalyticsView />}
          {activeTab === "referrals" && <ReferralReportsView />}
          {activeTab === "students" && <StudentReportsView />}
        </>
      )}
    </div>
  );
}
