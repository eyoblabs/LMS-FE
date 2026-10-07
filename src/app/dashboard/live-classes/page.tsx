"use client";

import React, { useEffect } from "react";
import { LIVE_CLASS_TAB_EMPTY_KEY, useI18n } from "@/i18n";
import { useStudentLiveClassesStore } from "@/stores/student/useStudentLiveClassesStore";
import { LiveClassesHeader } from "@/components/dashboard/student/live-classes/LiveClassesHeader";
import { LiveClassesStatsGrid } from "@/components/dashboard/student/live-classes/LiveClassesStatsGrid";
import { LiveClassesTabs } from "@/components/dashboard/student/live-classes/LiveClassesTabs";
import { LiveClassCardItem } from "@/components/dashboard/student/live-classes/LiveClassCardItem";
import { LiveClassesAttendanceBanner } from "@/components/dashboard/student/live-classes/LiveClassesAttendanceBanner";
import { LiveClassesSkeleton } from "@/components/dashboard/student/live-classes/LiveClassesSkeleton";

export default function StudentLiveClassesPage() {
  const { t } = useI18n();
  const { classes, stats, activeTab, isLoading, setActiveTab, fetchLiveClasses } =
    useStudentLiveClassesStore();

  useEffect(() => {
    fetchLiveClasses();
  }, [fetchLiveClasses]);

  if (isLoading && classes.length === 0) {
    return <LiveClassesSkeleton />;
  }

  const filteredClasses = classes.filter((cls) => {
    if (activeTab === "live") {
      return cls.statusBadge === "LIVE NOW" || cls.roomIsOpen;
    }
    if (activeTab === "completed") {
      return cls.statusBadge === "COMPLETED";
    }
    // "upcoming" shows upcoming and starting soon
    return cls.statusBadge !== "COMPLETED";
  });

  return (
    <div className="space-y-7 pb-16">
      {/* Header */}
      <LiveClassesHeader />

      {/* Top Stats */}
      <LiveClassesStatsGrid stats={stats} />

      {/* Filter Tabs */}
      <LiveClassesTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Classes List */}
      <div className="space-y-4">
        {filteredClasses.length > 0 ? (
          filteredClasses.map((item) => (
            <LiveClassCardItem key={item.id} item={item} />
          ))
        ) : (
          <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl p-8 text-center text-sm text-[#7A8272] dark:text-[#8D9685]">
            {t(LIVE_CLASS_TAB_EMPTY_KEY[activeTab])}
          </div>
        )}
      </div>

      {/* Attendance Summary Banner */}
      <LiveClassesAttendanceBanner
        attendancePercent={stats.attendancePercent}
      />
    </div>
  );
}
