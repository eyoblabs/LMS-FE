"use client";

import React from "react";
import { Mail, Plus, Sparkles } from "lucide-react";
import { TeacherView, TeacherModal } from "@/data/data";
import { TeacherKpiGrid } from "./TeacherKpiGrid";
import { TeacherSchedulePanel } from "./TeacherSchedulePanel";
import { TeacherStudentProgressCard } from "./TeacherStudentProgressCard";
import { TeacherSubmissionsCard } from "./TeacherSubmissionsCard";

interface TeacherDashboardOverviewProps {
  onSelectView: (view: TeacherView) => void;
  onOpenModal: (modal: TeacherModal) => void;
}

export function TeacherDashboardOverview({
  onSelectView,
  onOpenModal,
}: TeacherDashboardOverviewProps) {
  return (
    <div className="content">
      {/* HERO WELCOME HEADER MATCHING IMAGE 1 */}
      <section className="dashboard-hero flex justify-between items-end mb-6">
        <div>
          <span className="dash-eyebrow text-xs tracking-wider font-bold text-[#66705B] block mb-1 uppercase">
            THURSDAY · JULY 30, 2026
          </span>
          <h1 className="text-3xl font-bold font-bricolage text-[#292907] flex items-center gap-2">
            Selam, Dawit <Sparkles className="w-5 h-5 text-[#D9A441] fill-[#D9A441]" />
          </h1>
          <p className="text-xs text-[#737669] mt-1">
            Here’s the learning activity you’re guiding today.
          </p>
        </div>

        <div className="header-actions flex gap-2">
          <button
            type="button"
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-white border border-[#D8D8CC] rounded-lg text-[#38452E] hover:bg-gray-50 transition-colors"
            onClick={() => onSelectView("notifications")}
          >
            <Mail className="w-3.5 h-3.5" />
            Inbox
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-[#30402C] text-white rounded-lg hover:bg-[#42563A] transition-colors"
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
