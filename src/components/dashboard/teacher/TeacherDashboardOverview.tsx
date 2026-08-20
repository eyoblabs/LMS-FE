"use client";

import { Inbox, Plus } from "lucide-react";
import { TeacherView, TeacherModal } from "@/data/data";
import { useAuthStore } from "@/stores/authStore";
import { TeacherKpiGrid } from "./TeacherKpiGrid";
import { TeacherSchedulePanel } from "./TeacherSchedulePanel";
import { TeacherStudentProgressCard } from "./TeacherStudentProgressCard";
import { TeacherSubmissionsCard } from "./TeacherSubmissionsCard";

interface TeacherDashboardOverviewProps {
  onSelectView: (view: TeacherView) => void;
  onOpenModal: (modal: TeacherModal) => void;
}

export const TeacherDashboardOverview = ({
  onSelectView,
  onOpenModal,
}: TeacherDashboardOverviewProps) => {
  const { user } = useAuthStore();
  const teacherName = user?.name || (user?.email ? user.email.split("@")[0] : "Teacher");
  const todayFormatted = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).toUpperCase();

  return (
    <div className="content p-4 sm:p-6 space-y-6">
      {/* HERO WELCOME HEADER MATCHING FIGMA DESIGN */}
      <section className="dashboard-hero flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <span className="text-[11px] tracking-wider font-bold text-[#6A7365] block mb-1 uppercase">
            {todayFormatted}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-bricolage text-[#1E271B] flex items-center gap-2">
            Selam, {teacherName} <span className="text-brand-gold text-2xl font-normal">✦</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#6A7365] mt-1">
            Here’s the learning activity you’re guiding today.
          </p>
        </div>

        <div className="header-actions flex items-center gap-2.5">
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-white border border-[#D8D8CC] rounded-xl text-[#292907] hover:bg-gray-50 transition-colors shadow-none cursor-pointer"
            onClick={() => onSelectView("notifications")}
          >
            <Inbox className="w-4 h-4 text-[#292907]" />
            Inbox
          </button>
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-[#1D321F] text-white rounded-xl hover:bg-[#2A442D] transition-colors shadow-none cursor-pointer"
            onClick={() => onOpenModal("create")}
          >
            <Plus className="w-4 h-4" />
            Create course
          </button>
        </div>
      </section>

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
