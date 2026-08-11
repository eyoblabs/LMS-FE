"use client";

import React from "react";
import { MoreVertical } from "lucide-react";
import { teacherRecentActivity, TeacherView } from "@/data/data";

interface TeacherSchedulePanelProps {
  onSelectView: (view: TeacherView) => void;
}

export function TeacherSchedulePanel({ onSelectView }: TeacherSchedulePanelProps) {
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
      <div className="live-session bg-gradient-to-r from-[#FDFDF7] to-[#F5F7EC] border border-[#E3E5D8] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-3">
        <div className="session-time min-w-[60px]">
          <b className="font-bricolage text-xl text-[#292907] block leading-none">10:00</b>
          <span className="text-[9px] text-[#7B8175] font-semibold mt-1 block uppercase">AM · 90 MIN</span>
        </div>
        <div className="session-rule hidden sm:block w-0.5 h-12 bg-[#D9A441] rounded" />
        <div className="session-content flex-1">
          <span className="status-chip text-[9px] font-extrabold bg-[#E0ECD7] text-[#477337] px-2 py-0.5 rounded-full tracking-wider uppercase">
            UPCOMING
          </span>
          <b className="font-bricolage text-sm text-[#292907] block mt-1">
            ቅኔ ቤት — Qene Composition, Module 4
          </b>
          <p className="text-xs text-[#737669] mt-0.5">
            42 enrolled · Room opens in 2 hours
          </p>
          <div className="session-people flex mt-2">
            <i className="w-5 h-5 rounded-full bg-[#687F5D] text-white text-[8px] font-bold not-italic flex items-center justify-center border-2 border-white -mr-1">
              DT
            </i>
            <i className="w-5 h-5 rounded-full bg-[#BD8E62] text-white text-[8px] font-bold not-italic flex items-center justify-center border-2 border-white -mr-1">
              YA
            </i>
            <i className="w-5 h-5 rounded-full bg-[#D9A441] text-[#4C3E16] text-[8px] font-bold not-italic flex items-center justify-center border-2 border-white">
              +40
            </i>
          </div>
        </div>
        <button
          type="button"
          className="px-4 py-2 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors self-stretch sm:self-center"
        >
          Open room →
        </button>
      </div>

      {/* SESSION 2: COMPACT */}
      <div className="live-session compact bg-white border border-[#E3E5D8] rounded-xl p-4 flex items-center gap-4">
        <div className="session-time min-w-[60px]">
          <b className="font-bricolage text-xl text-[#292907] block leading-none">02:00</b>
          <span className="text-[9px] text-[#7B8175] font-semibold mt-1 block uppercase">PM · 60 MIN</span>
        </div>
        <div className="session-rule hidden sm:block w-0.5 h-12 bg-gray-200 rounded" />
        <div className="session-content flex-1">
          <b className="font-bricolage text-sm text-[#292907] block">
            Ge’ez Language — Conversation Practice
          </b>
          <p className="text-xs text-[#737669] mt-0.5">128 enrolled · Scheduled</p>
        </div>
        <button
          type="button"
          className="px-4 py-2 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg hover:bg-gray-50 transition-colors"
        >
          Details
        </button>
      </div>

      {/* RECENT ACTIVITY */}
      <div className="panel-heading activity-heading mt-6 pt-4 border-t border-[#EFEEE7] flex justify-between items-center">
        <h3 className="text-base font-bold font-bricolage text-[#292907]">Recent activity</h3>
        <button type="button" className="text-xs font-bold text-[#52683B] hover:underline">
          View all →
        </button>
      </div>
      <div className="activity-modern divide-y divide-[#EFEEE7]">
        {teacherRecentActivity.map((act, idx) => (
          <div className="activity-row flex items-center gap-3 py-3" key={idx}>
            <span className="initials w-8 h-8 rounded-full bg-[#D9A441] text-[#352B10] font-bold text-xs flex items-center justify-center shrink-0">
              {act.initials}
            </span>
            <div className="flex-1">
              <p className="text-xs text-[#292907] font-medium">{act.text}</p>
              <small className="text-[10px] text-[#898B80]">{act.time}</small>
            </div>
            <button type="button" className="text-gray-400 hover:text-gray-600">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
