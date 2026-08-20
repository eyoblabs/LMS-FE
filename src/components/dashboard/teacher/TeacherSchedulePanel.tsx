"use client";

import React, { useEffect } from "react";
import { AvatarGroup } from "@/components/ui/avatar";
import { teacherRecentActivity, TeacherView } from "@/data/data";
import { useTeacherLiveClassesStore } from "@/stores/teacher";

interface TeacherSchedulePanelProps {
  onSelectView: (view: TeacherView) => void;
}

export const TeacherSchedulePanel = ({ onSelectView }: TeacherSchedulePanelProps) => {
  const { liveClasses, fetchLiveClasses } = useTeacherLiveClassesStore();

  useEffect(() => {
    fetchLiveClasses();
  }, [fetchLiveClasses]);

  const firstClass = liveClasses && liveClasses.length > 0 ? liveClasses[0] : null;

  return (
    <div className="card live-panel bg-white border border-[#E8E6DC] rounded-xl p-5">
      {/* HEADER */}
      <div className="panel-heading flex justify-between items-center mb-4">
        <div>
          <span className="dash-eyebrow text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
            TODAY’S SCHEDULE
          </span>
          <h3 className="text-base font-bold font-bricolage text-[#292907]">Live classes</h3>
        </div>
        <button
          type="button"
          className="text-xs font-bold text-[#52683B] hover:underline"
          onClick={() => onSelectView("live-classes")}
        >
          View calendar →
        </button>
      </div>

      {/* SESSION 1: HIGHLIGHTED (UPCOMING) */}
      <div className="live-session bg-linear-to-r from-[#FDFDF7] to-[#F5F7EC] border border-[#E3E5D8] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-3">
        <div className="session-time min-w-15">
          <b className="font-bricolage text-xl text-[#292907] block leading-none">
            {firstClass ? new Date(firstClass.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "10:00"}
          </b>
          <span className="text-[9px] text-[#7B8175] font-semibold mt-1 block uppercase">
            {firstClass ? `${firstClass.durationMinutes} MIN` : "AM · 90 MIN"}
          </span>
        </div>
        <div className="session-rule hidden sm:block w-0.5 h-12 bg-brand-gold rounded" />
        <div className="session-content flex-1">
          <span className="status-chip text-[9px] font-extrabold bg-[#E0ECD7] text-[#477337] px-2 py-0.5 rounded-full tracking-wider uppercase">
            {firstClass ? firstClass.status.toUpperCase() : "UPCOMING"}
          </span>
          <b className="font-bricolage text-sm text-[#292907] block mt-1">
            {firstClass ? firstClass.title : "ቅኔ ቤት — Qene Composition, Module 4"}
          </b>
          <p className="text-xs text-[#737669] mt-0.5">
            42 enrolled · Room open for virtual session
          </p>
          <div className="session-people flex mt-2">
            <AvatarGroup
              avatars={firstClass?.attendees?.map((a) => ({
                src: a.avatarUrl,
                alt: a.initials,
                fallback: a.initials,
              })) ?? [
                { fallback: "DT" },
                { fallback: "YA" },
                { fallback: "+40" },
              ]}
            />
          </div>
        </div>
        <button
          type="button"
          className="cta px-4 py-2 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors self-end sm:self-center"
          onClick={() => onSelectView("live-classes")}
        >
          Join Room
        </button>
      </div>

      {/* RECENT ACTIVITY */}
      <div className="mt-6 pt-4 border-t border-[#EFEEE7]">
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-bold text-xs uppercase tracking-wider text-[#66705B]">Recent Activity</h4>
          <span className="text-[10px] text-gray-400 font-semibold">Realtime feed</span>
        </div>
        <div className="space-y-3">
          {teacherRecentActivity.map((act, i) => (
            <div key={i} className="flex justify-between items-center text-xs">
              <span className="text-[#292907] font-medium">{act.text}</span>
              <span className="text-[10px] text-gray-400">{act.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
