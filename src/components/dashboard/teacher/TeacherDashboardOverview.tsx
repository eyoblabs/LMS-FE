"use client";

import { Plus, Mic, Video, FileText, MessageSquare, BookPlus } from "lucide-react";
import { TeacherView, TeacherModal } from "@/data/data";
import { useAuthStore } from "@/stores/authStore";
import { useTeacherAnalyticsStore, useTeacherUIStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { PortalQuickActions, type QuickActionItem } from "@/components/shared/PortalQuickActions";
import { TeacherDashboardSkeleton } from "./TeacherDashboardSkeleton";
import { TeacherKpiGrid } from "./TeacherKpiGrid";
import { LiturgicalTodayCard } from "./LiturgicalTodayCard";
import { TeacherSchedulePanel } from "./TeacherSchedulePanel";
import { TeacherStudentProgressCard } from "./TeacherStudentProgressCard";
import { TeacherSubmissionsCard } from "./TeacherSubmissionsCard";

interface TeacherDashboardOverviewProps {
  onSelectView: (view: TeacherView) => void;
  onOpenModal?: (modal: TeacherModal) => void;
  onOpenCreateWizard: () => void;
}

export const TeacherDashboardOverview = ({
  onSelectView,
  onOpenCreateWizard,
}: TeacherDashboardOverviewProps) => {
  const { user } = useAuthStore();
  const { analytics, isLoading: analyticsLoading } = useTeacherAnalyticsStore();
  const isSimpleMode = useTeacherUIStore((s) => s.isSimpleMode);
  const { t } = useI18n();
  const teacherName = user?.name || (user?.email ? user.email.split("@")[0] : t("common.teacher"));
  const hour = new Date().getHours();
  const greetingKey =
    hour < 12 ? "dashboard.heroGreetingMorning" : hour < 17 ? "dashboard.heroGreetingAfternoon" : "dashboard.heroGreetingEvening";

  if (analyticsLoading && !analytics) {
    return <TeacherDashboardSkeleton />;
  }

  const quickActions: QuickActionItem[] = [
    {
      id: "audio",
      label: t("simpleTeacherToday.listenChants"),
      hint: t("simpleTeacherToday.listenChantsHint"),
      icon: Mic,
      onClick: () => onSelectView("audio-feedback"),
      accent: "gold",
    },
    {
      id: "live",
      label: t("simpleTeacherToday.startLiveGubae"),
      hint: t("simpleTeacherToday.startLiveGubaeHint"),
      icon: Video,
      onClick: () => onSelectView("live-classes"),
      accent: "green",
    },
    {
      id: "assignments",
      label: t("simpleTeacherToday.gradeWrittenWork"),
      hint: t("simpleTeacherToday.gradeWrittenWorkHint"),
      icon: FileText,
      onClick: () => onSelectView("assignments"),
      accent: "gold",
    },
    {
      id: "messages",
      label: t("simpleTeacherToday.messageStudents"),
      hint: t("simpleTeacherToday.messageStudentsHint"),
      icon: MessageSquare,
      onClick: () => onSelectView("messages"),
      accent: "green",
    },
    {
      id: "new-course",
      label: t("simpleTeacherToday.newCourse"),
      hint: t("simpleTeacherToday.newCourseHint"),
      icon: BookPlus,
      onClick: onOpenCreateWizard,
      accent: "gold",
    },
  ];

  return (
    <div className="content p-4 sm:p-6 space-y-6">
      {/* HERO WELCOME HEADER MATCHING FIGMA DESIGN */}
      <section className="dashboard-hero flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-bricolage text-[#1E271B] flex items-center gap-2">
            {t(greetingKey, { name: teacherName })}
          </h1>
          <p className="text-xs sm:text-sm text-[#6A7365] mt-1">
            {t("dash.heroSubtitle")}
          </p>
        </div>

        <div className="header-actions flex items-center gap-2.5">
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-[#1D321F] text-white rounded-xl hover:bg-[#2A442D] transition-colors shadow-none cursor-pointer"
            onClick={onOpenCreateWizard}
          >
            <Plus className="w-4 h-4" />
            {t("dash.createCourse")}
          </button>
        </div>
      </section>

      {/* ONE-CLICK TODAY TASKS (Simple Mode) */}
      {isSimpleMode && (
        <PortalQuickActions
          title={t("simpleTeacherToday.todayTasksTitle")}
          subtitle={t("simpleTeacherToday.todayTasksSubtitle")}
          actions={quickActions}
          columnsClassName="grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
        />
      )}

      {/* TODAY IN THE LITURGICAL CALENDAR */}
      <LiturgicalTodayCard onSelectView={onSelectView} />

      {/* 4 KPI CARDS GRID */}
      <TeacherKpiGrid />

      {/* MAIN DASHBOARD GRID (SCHEDULE + SIDEBAR CARDS) */}
      <section className="modern-dashboard-grid grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT SCHEDULE PANEL (2 COLS) */}
        <div className="lg:col-span-2">
          <TeacherSchedulePanel onSelectView={onSelectView} />
        </div>

        {/* RIGHT SIDEBAR (1 COL) */}
        <div className="flex flex-col gap-6">
          <TeacherStudentProgressCard onSelectView={onSelectView} />
          <TeacherSubmissionsCard onSelectView={onSelectView} />
        </div>
      </section>
    </div>
  );
}
