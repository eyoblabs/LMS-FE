"use client";

import React, { useEffect, useState } from "react";
import { useAdminAdmissionsStore } from "@/stores/admin/useAdminAdmissionsStore";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { AdmissionsHeader } from "./AdmissionsHeader";
import { AdmissionsStatsCards } from "./AdmissionsStatsCards";
import { AdmissionsToolbar } from "./AdmissionsToolbar";
import { AdmissionsTable } from "./AdmissionsTable";
import { AdmissionsGrid } from "./AdmissionsGrid";
import { AdmissionsTableSkeleton } from "./AdmissionsTableSkeleton";
import { AdmissionsDetailDrawer } from "./AdmissionsDetailDrawer";
import { EntranceExamsView } from "./EntranceExamsView";
import { InterviewsView } from "./InterviewsView";
import { EnrollmentView } from "./EnrollmentView";
import { FileCheck2, Award, UserCheck, Calendar } from "lucide-react";

export function AdminAdmissionsManagementView() {
  const { currentSubItem, setSubItem } = useAdminUIStore();
  const {
    applications,
    stats,
    isLoading,
    viewMode,
    selectedApplication,
    isDrawerOpen,
    fetchApplications,
    updateApplicationStatus,
    setSelectedApplication,
    setDrawerOpen,
  } = useAdminAdmissionsStore();

  const [isRefreshing, setIsRefreshing] = useState(false);
  const activeTab = currentSubItem || "applications";

  const loadData = async () => {
    setIsRefreshing(true);
    await fetchApplications();
    setIsRefreshing(false);
  };

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const tabs = [
    { id: "applications", label: "Applications", icon: FileCheck2 },
    { id: "entrance-exams", label: "Entrance Exams", icon: Award },
    { id: "interviews", label: "Interviews", icon: Calendar },
    { id: "enrollment", label: "Enrollment Ledger", icon: UserCheck },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <AdmissionsHeader onRefresh={loadData} isRefreshing={isRefreshing} />
      <AdmissionsStatsCards stats={stats} isLoading={isLoading} />

      {/* Sub-item Navigation Tabs */}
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

      {/* Sub-item Content Router */}
      {activeTab === "entrance-exams" && <EntranceExamsView />}
      {activeTab === "interviews" && <InterviewsView />}
      {activeTab === "enrollment" && <EnrollmentView />}
      {activeTab === "applications" && (
        <div className="space-y-4">
          <AdmissionsToolbar />
          {isLoading ? (
            <AdmissionsTableSkeleton />
          ) : viewMode === "table" ? (
            <AdmissionsTable
              applications={applications}
              onSelect={(app) => {
                setSelectedApplication(app);
                setDrawerOpen(true);
              }}
              onQuickStatusChange={(id, status) => updateApplicationStatus(id, status)}
            />
          ) : (
            <AdmissionsGrid
              applications={applications}
              onSelect={(app) => {
                setSelectedApplication(app);
                setDrawerOpen(true);
              }}
            />
          )}
        </div>
      )}

      {/* Detail Drawer */}
      <AdmissionsDetailDrawer
        application={selectedApplication}
        isOpen={isDrawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedApplication(null);
        }}
        onStatusChange={updateApplicationStatus}
      />
    </div>
  );
}
