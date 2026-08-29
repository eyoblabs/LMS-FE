"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X, FileText, CheckCircle2, Mic, Inbox } from "lucide-react";
import { StudentAvatar } from "./StudentAvatar";
import { useI18n, TranslationKey } from "@/i18n";
import { TeacherStudentDetail } from "@/types/teacher";

type TFunction = (key: TranslationKey, vars?: Record<string, string | number>) => string;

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
  detail?: TeacherStudentDetail | null;
  onClose: () => void;
}

type DetailTab = "Progress" | "Grades" | "Timeline";

interface ActivityItem {
  icon: React.ReactNode;
  text: string;
  time: string;
}

const emptySubscribe = () => () => {};

function activityIcon(type: "lesson" | "quiz" | "assignment"): React.ReactNode {
  if (type === "quiz") {
    return <FileText className="w-3.5 h-3.5 text-[#8A5F32]" />;
  }
  if (type === "assignment") {
    return <CheckCircle2 className="w-3.5 h-3.5 text-[#567440]" />;
  }
  return <Mic className="w-3.5 h-3.5 text-[#567440]" />;
}

function formatActivityTime(t: TFunction, iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return t("common.yesterday");
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return t("students.minutesAgo", { n: Math.max(1, minutes) });
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return t("students.hoursAgo", { n: hours });
  return date.toLocaleDateString();
}

export function StudentDetailPanel({ student, detail, onClose }: StudentDetailPanelProps) {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<DetailTab>("Progress");
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const tabs: DetailTab[] = ["Progress", "Grades", "Timeline"];
  const tabLabels: Record<DetailTab, string> = {
    Progress: t("students.tabProgress"),
    Grades: t("students.tabGrades"),
    Timeline: t("students.tabTimeline"),
  };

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
              {tabLabels[tab]}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {activeTab === "Progress" && (
            <ProgressTabContent progress={student.progress} detail={detail} />
          )}
          {activeTab === "Grades" && <GradesTabContent grade={student.grade} detail={detail} />}
          {activeTab === "Timeline" && <TimelineTabContent detail={detail} />}
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ─── Progress Tab ─── */
function ProgressTabContent({
  progress,
  detail,
}: {
  progress: number;
  detail?: TeacherStudentDetail | null;
}) {
  const { t } = useI18n();
  const overall = detail ? detail.overallProgress : progress;
  const modules =
    detail && detail.courses.length > 0
      ? detail.courses.map((c) => ({
          name: c.courseTitle,
          percent: c.progress,
        }))
      : [];
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <StatCard label={t("students.overallProgress")} value={`${overall}%`} />
        {detail && !detail.attendanceAvailable ? (
          <StatCard label={t("students.attendance")} value="—" />
        ) : null}
      </div>

      <div>
        <h4 className="text-xs font-bold text-[#292907] mb-3">{t("students.moduleCompletion")}</h4>
        {modules.length > 0 ? (
          <div className="space-y-2.5">
            {modules.map((mod) => (
              <div key={mod.name} className="flex items-center justify-between gap-3">
                <span className="text-xs text-[#565950] truncate flex-1">{mod.name}</span>
                <span className="text-xs font-bold text-[#292907] w-10 text-right">
                  {mod.percent}%
                </span>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState label={t("students.noCourseActivity")} />
        )}
      </div>

      <RecentActivity detail={detail} />
    </>
  );
}

/* ─── Grades Tab ─── */
function GradesTabContent({
  grade,
  detail,
}: {
  grade: string;
  detail?: TeacherStudentDetail | null;
}) {
  const { t } = useI18n();
  const g = detail?.grades;
  const entries = g
    ? [
        { label: t("students.gradeQeneMeterQuiz"), value: g.quiz != null ? `${g.quiz}%` : null },
        { label: t("students.gradeWrittenAssignment"), value: g.assignment != null ? `${g.assignment}%` : null },
        { label: t("students.gradeOralExamination"), value: g.audio != null ? `${g.audio}%` : null },
        { label: t("students.gradeMidterm"), value: g.fekad != null ? (g.fekad ? "✓" : "—") : null },
      ].filter((e) => e.value != null)
    : [];
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <StatCard label={t("students.currentGrade")} value={grade} />
        {detail?.mastery != null ? (
          <StatCard label={t("students.mastery")} value={`${Math.round(detail.mastery)}%`} />
        ) : null}
      </div>

      <div>
        <h4 className="text-xs font-bold text-[#292907] mb-3">{t("students.assessmentBreakdown")}</h4>
        {entries.length > 0 ? (
          <div className="space-y-2">
            {entries.map((entry) => (
              <div
                key={entry.label}
                className="flex items-center justify-between bg-[#FAF9F3] border border-[#E8E6DC] rounded-lg px-3 py-2.5"
              >
                <span className="text-xs text-[#565950]">{entry.label}</span>
                <span className="text-xs font-bold text-[#292907]">{entry.value}</span>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState label={t("students.noGrades")} />
        )}
      </div>
    </>
  );
}

/* ─── Timeline Tab ─── */
function TimelineTabContent({ detail }: { detail?: TeacherStudentDetail | null }) {
  const { t } = useI18n();
  const activities: ActivityItem[] = (detail?.recentActivity ?? []).map((act) => ({
    icon: activityIcon(act.type),
    text: act.title,
    time: formatActivityTime(t, act.date),
  }));
  return (
    <div>
      <h4 className="text-xs font-bold text-[#292907] mb-3">{t("students.recentActivity")}</h4>
      {activities.length > 0 ? (
        <div className="space-y-3">
          {activities.map((act, i) => (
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
      ) : (
        <EmptyState label={t("students.noActivity")} />
      )}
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

/* ─── Empty State ─── */
function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center gap-2">
      <Inbox className="w-6 h-6 text-[#C9C6BA]" />
      <span className="text-xs text-[#A1A397]">{label}</span>
    </div>
  );
}

/* ─── Recent Activity Section ─── */
function RecentActivity({ detail }: { detail?: TeacherStudentDetail | null }) {
  const { t } = useI18n();
  const activities: ActivityItem[] = (detail?.recentActivity?.slice(0, 3) ?? []).map((act) => ({
    icon: activityIcon(act.type),
    text: act.title,
    time: formatActivityTime(t, act.date),
  }));
  return (
    <div>
      <h4 className="text-xs font-bold text-[#292907] mb-3">{t("students.recentActivity")}</h4>
      {activities.length > 0 ? (
        <div className="space-y-3">
          {activities.map((act, i) => (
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
      ) : (
        <EmptyState label={t("students.noActivity")} />
      )}
    </div>
  );
}
