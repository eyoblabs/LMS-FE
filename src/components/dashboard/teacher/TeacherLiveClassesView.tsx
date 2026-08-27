"use client";

import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherLiveClassesStore, useTeacherCoursesStore } from "@/stores/teacher";
import { TeacherJoinToken } from "@/types/teacher";
import { LiveClass } from "@/types/teacher";
import { ScheduleLiveClassModal } from "./live-classes/ScheduleLiveClassModal";
import { JoinInfoModal } from "./live-classes/JoinInfoModal";
import { useI18n } from "@/i18n";

interface TeacherLiveClassesViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

interface LiveClassCard {
  id: string;
  title: string;
  timeText: string;
  badgeText: string;
  badgeType: "startsIn" | "scheduled" | "pending" | "completed";
  category: "Upcoming" | "Pending Approval" | "Completed" | "Cancelled";
  actions: {
    label: string;
    variant: "primary" | "outline" | "text";
    onClick?: () => void;
  }[];
}

const statusBadgeStyles: Record<string, string> = {
  startsIn: "bg-[#E0ECD7] text-[#477337]",
  scheduled: "bg-[#EBEAE4] text-[#6C6C64]",
  pending: "bg-[#F5ECCB] text-[#856519]",
  completed: "bg-[#EBEAE4] text-[#6C6C64]",
};

export function TeacherLiveClassesView({ onOpenModal }: TeacherLiveClassesViewProps) {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<"Upcoming" | "Pending Approval" | "Completed" | "Cancelled">("Upcoming");
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [joinInfo, setJoinInfo] = useState<TeacherJoinToken | null>(null);
  const [creating, setCreating] = useState(false);

  const {
    liveClasses: apiSessions,
    isLoading,
    fetchLiveClasses,
    createLiveClass,
    fetchJoinToken,
  } = useTeacherLiveClassesStore();
  const { courses, fetchCourses } = useTeacherCoursesStore();

  useEffect(() => {
    fetchLiveClasses();
    fetchCourses();
  }, [fetchLiveClasses, fetchCourses]);

  const cardsToDisplay: LiveClassCard[] =
    apiSessions && apiSessions.length > 0
      ? apiSessions.map((s: LiveClass) => ({
          id: s.id,
          title: s.title,
          timeText: s.scheduledAt ? new Date(s.scheduledAt).toLocaleString() : t("liveClasses.tbd"),
          badgeText: s.status,
          badgeType: s.status === "Scheduled" ? "scheduled" : "completed",
          category: "Upcoming" as const,
          actions: [
            {
              label: t("liveClasses.joinSession"),
              variant: "primary" as const,
              onClick: async () => {
                const info = await fetchJoinToken(s.id);
                if (info) setJoinInfo(info);
              },
            },
          ],
        }))
      : [];

  const filteredCards = cardsToDisplay.filter((card) => card.category === activeTab);

  const handleCreateSubmit = async (data: { courseId: string; title: string; scheduledAt: string }) => {
    setCreating(true);
    const created = await createLiveClass({
      course: data.courseId,
      title: data.title,
      scheduled_at: data.scheduledAt ? new Date(data.scheduledAt).toISOString() : new Date().toISOString(),
    });
    setCreating(false);
    if (created) {
      setScheduleOpen(false);
    }
  };

  const openRoom = () => {
    if (!joinInfo) return;
    const isProd = typeof window !== "undefined" && window.location.hostname !== "localhost";
    const serverUrl =
      joinInfo.url ||
      (isProd ? "https://livekit.gubaye.org" : "http://localhost:7880");
    const target = `${serverUrl}?token=${encodeURIComponent(joinInfo.token)}`;
    window.open(target, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("liveClasses.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            {t("liveClasses.subtitle")}
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer shadow-sm"
          data-tour="schedule-live-btn"
          onClick={() => setScheduleOpen(true)}
        >
          <Plus className="w-4 h-4" />
          {t("liveClasses.scheduleCta")}
        </button>
      </section>

      {/* Tabs */}
      <div className="border-b border-[#E8E6DC] flex gap-4 sm:gap-6 text-xs font-semibold overflow-x-auto">
        {([
          { key: "Upcoming", label: t("liveClasses.tabUpcoming") },
          { key: "Pending Approval", label: t("liveClasses.tabPendingApproval") },
          { key: "Completed", label: t("liveClasses.tabCompleted") },
          { key: "Cancelled", label: t("liveClasses.tabCancelled") },
        ] as const).map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`pb-3 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.key
                ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                : "text-[#77796E] hover:text-[#292907]"
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isLoading && (
        <div className="flex justify-center items-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent" />
        </div>
      )}

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCards.map((card) => (
          <div
            key={card.id}
            className="bg-white border border-[#E8E6DC] rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-[#D6DCBF] transition-all shadow-xs"
          >
            <div>
              <div className="flex justify-between items-start gap-2 mb-2">
                <h3 className="font-bold text-sm font-bricolage text-[#292907] leading-snug">
                  {card.title}
                </h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    statusBadgeStyles[card.badgeType]
                  }`}
                >
                  {card.badgeText}
                </span>
              </div>
              <p className="text-xs text-[#77796E] font-medium">{card.timeText}</p>
            </div>
            <div className="flex justify-end items-center gap-2 pt-3 border-t border-[#F2F1EA]">
              {card.actions.map((act) => (
                <button
                  key={act.label}
                  type="button"
                  onClick={act.onClick}
                  className="px-4 py-2 bg-[#30402C] text-white text-xs font-bold rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer"
                >
                  {act.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Modals */}
      {scheduleOpen && (
        <ScheduleLiveClassModal
          courses={courses}
          creating={creating}
          onClose={() => setScheduleOpen(false)}
          onSubmit={handleCreateSubmit}
        />
      )}

      {joinInfo && (
        <JoinInfoModal
          joinInfo={joinInfo}
          onClose={() => setJoinInfo(null)}
          onOpenRoom={openRoom}
        />
      )}
    </div>
  );
}
