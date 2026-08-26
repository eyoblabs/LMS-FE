"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X, FileText, CheckCircle2, Mic, AlertTriangle } from "lucide-react";
import { StudentAvatar } from "./StudentAvatar";
import { ProgressBar } from "./ProgressBar";

export interface StudentRow {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  course: string;
  progress: number;
  attendance: string;
  grade: string;
  lastActivity: string;
  category: string;
}

interface StudentDetailPanelProps {
  student: StudentRow;
  onClose: () => void;
}

type DetailTab = "Progress" | "Attendance" | "Grades" | "Timeline";

interface ActivityItem {
  icon: React.ReactNode;
  text: string;
  time: string;
}

const mockModules = [
  { name: "Module 1 — Introduction", percent: 100 },
  { name: "Module 2 — Practice", percent: 82 },
  { name: "Module 3 — Advanced", percent: 40 },
];

const mockActivities: ActivityItem[] = [
  {
    icon: <FileText className="w-3.5 h-3.5 text-[#567440]" />,
    text: "Bereket Assefa submitted the Qene Meter written assignment",
    time: "12 min ago",
  },
  {
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-[#567440]" />,
    text: 'Committee approved "Ge\'ez Language — Level 1"',
    time: "1 hour ago",
  },
  {
    icon: <Mic className="w-3.5 h-3.5 text-[#8A5F32]" />,
    text: "You recorded voice feedback for Hiwot Girma's oral exam",
    time: "3 hours ago",
  },
  {
    icon: <AlertTriangle className="w-3.5 h-3.5 text-[#D9A441]" />,
    text: 'ስነ ምግባር — "Christian Ethics" returned for revision by Gemgami',
    time: "Yesterday",
  },
];

const emptySubscribe = () => () => {};

export function StudentDetailPanel({ student, onClose }: StudentDetailPanelProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>("Progress");
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const tabs: DetailTab[] = ["Progress", "Attendance", "Grades", "Timeline"];
  const attendanceNum = parseInt(student.attendance) || 0;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  if (typeof window === "undefined" || !mounted) return null;

  return createPortal(
    <div
      className={`overlay-scope fixed inset-0 z-[99999] flex justify-end transition-all duration-300 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
      onClick={onClose}
    >
      {/* Subtle blurred backdrop */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />

      {/* Slide-in Drawer */}
      <div
        className={`relative w-full max-w-sm bg-white shadow-2xl flex flex-col h-full z-10 transition-transform duration-300 ease-out ${
          mounted ? "translate-x-0" : "translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#EFEEE7] flex items-center justify-between shrink-0 bg-[#FAFAF6]">
          <h3 className="text-sm font-bold font-bricolage text-[#292907]">{student.name}</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] hover:bg-black/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Student Identity */}
        <div className="px-5 pt-4 pb-3 flex items-center gap-3 shrink-0">
          <StudentAvatar initials={student.initials} bgClass={student.avatarBg} size="lg" />
          <div>
            <b className="text-sm font-bold text-[#292907] block">{student.name}</b>
            <span className="text-xs text-[#77796E]">{student.course}</span>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="px-5 border-b border-[#E8E6DC] flex gap-4 text-xs font-semibold shrink-0">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-2.5 transition-colors cursor-pointer ${
                activeTab === tab
                  ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                  : "text-[#77796E] hover:text-[#292907]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {activeTab === "Progress" && (
            <ProgressTabContent
              progress={student.progress}
              attendance={attendanceNum}
            />
          )}
          {activeTab === "Attendance" && (
            <AttendanceTabContent attendance={attendanceNum} />
          )}
          {activeTab === "Grades" && (
            <GradesTabContent grade={student.grade} />
          )}
          {activeTab === "Timeline" && (
            <TimelineTabContent />
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ─── Progress Tab ─── */
function ProgressTabContent({ progress, attendance }: { progress: number; attendance: number }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Overall Progress" value={`${progress}%`} />
        <StatCard label="Attendance" value={`${attendance}%`} />
      </div>

      <div>
        <h4 className="text-xs font-bold text-[#292907] mb-3">Module completion</h4>
        <div className="space-y-2.5">
          {mockModules.map((mod) => (
            <div key={mod.name} className="flex items-center justify-between gap-3">
              <span className="text-xs text-[#565950] truncate flex-1">{mod.name}</span>
              <span className="text-xs font-bold text-[#292907] w-10 text-right">
                {mod.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <RecentActivity />
    </>
  );
}

/* ─── Attendance Tab ─── */
function AttendanceTabContent({ attendance }: { attendance: number }) {
  const weeks = ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"];
  return (
    <>
      <StatCard label="Overall Attendance" value={`${attendance}%`} />
      <div>
        <h4 className="text-xs font-bold text-[#292907] mb-3">Weekly breakdown</h4>
        <div className="space-y-2">
          {weeks.map((week, i) => {
            const val = Math.max(50, Math.min(100, attendance + (i % 2 === 0 ? 5 : -8)));
            return (
              <div key={week} className="flex items-center gap-3">
                <span className="text-xs text-[#77796E] w-14">{week}</span>
                <div className="flex-1">
                  <ProgressBar value={val} showLabel />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

/* ─── Grades Tab ─── */
function GradesTabContent({ grade }: { grade: string }) {
  const gradeEntries = [
    { label: "Qene Meter Quiz", score: "92%", grade: "A" },
    { label: "Written Assignment", score: "78%", grade: "B+" },
    { label: "Oral Examination", score: "85%", grade: "A-" },
    { label: "Midterm", score: "70%", grade: "C" },
  ];
  return (
    <>
      <StatCard label="Current Grade" value={grade} />
      <div>
        <h4 className="text-xs font-bold text-[#292907] mb-3">Assessment breakdown</h4>
        <div className="space-y-2">
          {gradeEntries.map((entry) => (
            <div
              key={entry.label}
              className="flex items-center justify-between bg-[#FAF9F3] border border-[#E8E6DC] rounded-lg px-3 py-2.5"
            >
              <span className="text-xs text-[#565950]">{entry.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#77796E]">{entry.score}</span>
                <span className="text-xs font-bold text-[#292907]">{entry.grade}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ─── Timeline Tab ─── */
function TimelineTabContent() {
  return (
    <div>
      <h4 className="text-xs font-bold text-[#292907] mb-3">Recent activity</h4>
      <div className="space-y-3">
        {mockActivities.map((act, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#F0EFEA] flex items-center justify-center shrink-0 mt-0.5">
              {act.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-[#292907] leading-relaxed">{act.text}</p>
              <span className="text-[10px] text-[#A1A397]">{act.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Shared Stat Card ─── */
function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-[#FAF9F3] border border-[#E8E6DC] rounded-xl p-4">
      <span className="text-[10px] font-bold text-[#77796E] uppercase block mb-1">{label}</span>
      <b className="text-xl font-bold font-bricolage text-[#292907]">{value}</b>
    </div>
  );
}

/* ─── Recent Activity Section ─── */
function RecentActivity() {
  return (
    <div>
      <h4 className="text-xs font-bold text-[#292907] mb-3">Recent activity</h4>
      <div className="space-y-3">
        {mockActivities.map((act, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#F0EFEA] flex items-center justify-center shrink-0 mt-0.5">
              {act.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-[#292907] leading-relaxed">{act.text}</p>
              <span className="text-[10px] text-[#A1A397]">{act.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
