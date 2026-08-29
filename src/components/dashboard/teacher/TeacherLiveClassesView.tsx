"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherLiveClassesStore, useTeacherCoursesStore } from "@/stores/teacher";
import { TeacherJoinToken } from "@/types/teacher";
import { LiveClass } from "@/types/teacher";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { ScheduleLiveClassModal } from "./live-classes/ScheduleLiveClassModal";
import { JoinInfoModal } from "./live-classes/JoinInfoModal";
import { useI18n } from "@/i18n";
import { LiveKitProductionRoom } from "./live-classes/LiveKitProductionRoom";

/**
 * Generate a real LiveKit token via the local Next.js API route.
 * This signs the JWT server-side with the real LIVEKIT_API_KEY/SECRET.
 */
async function getLocalToken(
  roomName: string,
  identity: string,
  name?: string,
  isTeacher = true
): Promise<TeacherJoinToken | null> {
  try {
    const res = await fetch("/api/livekit/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roomName, identity, name, isTeacher }),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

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
  startsIn: "bg-[#E0ECD7] dark:bg-[#23351E] text-[#477337] dark:text-[#90C87E]",
  scheduled: "bg-[#EBEAE4] dark:bg-[#202B1D] text-[#6C6C64] dark:text-[#A1A397]",
  pending: "bg-[#F5ECCB] dark:bg-[#332A14] text-[#856519] dark:text-[#D9A441]",
  completed: "bg-[#EBEAE4] dark:bg-[#202B1D] text-[#6C6C64] dark:text-[#A1A397]",
};

export const TeacherLiveClassesView = ({ }: TeacherLiveClassesViewProps) => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<"Upcoming" | "Pending Approval" | "Completed" | "Cancelled">("Upcoming");
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [joinInfo, setJoinInfo] = useState<TeacherJoinToken | null>(null);
  const [selectedSessionTitle, setSelectedSessionTitle] = useState<string>("Live Class Session");
  const [inAppStudioOpen, setInAppStudioOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [sessionToDelete, setSessionToDelete] = useState<LiveClassCard | null>(null);
  const [deletePending, setDeletePending] = useState(false);

  const {
    liveClasses: apiSessions,
    isLoading,
    fetchLiveClasses,
    createLiveClass,
    deleteLiveClass,
    fetchJoinToken,
  } = useTeacherLiveClassesStore();
  const { courses, fetchCourses } = useTeacherCoursesStore();

  useEffect(() => {
    fetchLiveClasses();
    fetchCourses();
  }, [fetchLiveClasses, fetchCourses]);

  const fallbackMockSessions: LiveClassCard[] = [
    {
      id: "mock-live-1",
      title: "Introduction to Ge'ez Grammar & Syntax (Interactive Live Q&A)",
      timeText: "Today, 4:00 PM - 5:30 PM (Starts in 45m)",
      badgeText: "Starts in 45m",
      badgeType: "startsIn",
      category: "Upcoming",
      actions: [
        {
          label: t("liveClasses.joinSession") || "Join Session",
          variant: "primary",
          onClick: async () => {
            setSelectedSessionTitle("Introduction to Ge'ez Grammar & Syntax (Interactive Live Q&A)");
            const info = await fetchJoinToken("mock-live-1");
            if (info) {
              setJoinInfo(info);
            } else {
              // Generate a real token via the local Next.js API route
              const localToken = await getLocalToken("Geez-Grammar-Live", "teacher-gubaye", "Teacher");
              if (localToken) {
                setJoinInfo(localToken);
              }
            }
          },
        },
      ],
    },
    {
      id: "mock-live-2",
      title: "EOTC Liturgical Chant (Zema) Workshop & Voice Practice",
      timeText: "Tomorrow, 2:00 PM - 3:30 PM",
      badgeText: "Scheduled",
      badgeType: "scheduled",
      category: "Upcoming",
      actions: [
        {
          label: t("liveClasses.joinSession") || "Join Session",
          variant: "primary",
          onClick: async () => {
            setSelectedSessionTitle("EOTC Liturgical Chant (Zema) Workshop & Voice Practice");
            const localToken = await getLocalToken("Zema-Chant-Live", "teacher-gubaye", "Teacher");
            if (localToken) {
              setJoinInfo(localToken);
            }
          },
        },
      ],
    },
    {
      id: "mock-live-3",
      title: "Ancient Manuscript Preservation & Digital Cataloging",
      timeText: "Friday, 10:00 AM - 11:30 AM",
      badgeText: "Pending Approval",
      badgeType: "pending",
      category: "Pending Approval",
      actions: [],
    },
    {
      id: "mock-live-4",
      title: "Biblical Exegesis (Andemta Commentary) Seminar",
      timeText: "Last Week (Recorded)",
      badgeText: "Completed",
      badgeType: "completed",
      category: "Completed",
      actions: [],
    },
  ];

  const mappedApiSessions: LiveClassCard[] = (apiSessions || []).map((s: LiveClass) => ({
    id: s.id,
    title: s.title,
    timeText: s.scheduledAt ? new Date(s.scheduledAt).toLocaleString() : t("liveClasses.tbd"),
    badgeText: s.status,
    badgeType: s.status === "Scheduled" ? "scheduled" : "completed",
    category: "Upcoming" as const,
    actions: [
      {
        label: t("liveClasses.joinSession") || "Join Session",
        variant: "primary" as const,
        onClick: async () => {
          setSelectedSessionTitle(s.title);
          const info = await fetchJoinToken(s.id);
          if (info) {
            setJoinInfo(info);
          } else {
            // Fallback: generate a real token via local Next.js route
            const roomName = (s.title || "Live-Class").replace(/\s+/g, "-");
            const localToken = await getLocalToken(roomName, "teacher-gubaye", "Teacher");
            if (localToken) {
              setJoinInfo(localToken);
            }
          }
        },
      },
    ],
  }));

  // Combine real backend sessions with rich sample sessions so testing is always immediate
  const cardsToDisplay: LiveClassCard[] = [
    ...mappedApiSessions,
    ...fallbackMockSessions.filter((f) => !mappedApiSessions.some((m) => m.id === f.id || m.title === f.title)),
  ];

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

  const handleDeleteRequest = (card: LiveClassCard) => {
    setSessionToDelete(card);
  };

  const handleDeleteCancel = () => {
    if (deletePending) return;
    setSessionToDelete(null);
  };

  const handleDeleteConfirm = async () => {
    if (!sessionToDelete) return;
    setDeletePending(true);
    const ok = await deleteLiveClass(sessionToDelete.id);
    setDeletePending(false);
    if (ok) {
      setSessionToDelete(null);
    }
  };

  const canDelete = (cardId: string) => !cardId.startsWith("mock-live-");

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
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0] tracking-tight">
            {t("liveClasses.title")}
          </h1>
          <p className="text-xs text-[#77796E] dark:text-[#A1A397] mt-1.5">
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
      <div className="border-b border-[#E8E6DC] dark:border-[#2A3624] flex gap-4 sm:gap-6 text-xs font-semibold overflow-x-auto">
        {([
          { key: "Upcoming", label: t("liveClasses.tabUpcoming") },
          { key: "Pending Approval", label: t("liveClasses.tabPendingApproval") },
          { key: "Completed", label: t("liveClasses.tabCompleted") },
          { key: "Cancelled", label: t("liveClasses.tabCancelled") },
        ] as const).map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`pb-3 whitespace-nowrap transition-colors cursor-pointer ${activeTab === tab.key
              ? "border-b-2 border-[#30402C] text-[#292907] dark:text-[#F8F7F0] font-bold"
              : "text-[#77796E] dark:text-[#8E9B82] hover:text-[#292907] dark:hover:text-[#F8F7F0]"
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
      {filteredCards.length === 0 ? (
        <div className="py-12 text-center rounded-2xl border border-dashed border-[#E8E6DC] dark:border-[#2A3624] bg-[#FAF9F3] dark:bg-[#182015] p-8">
          <p className="text-xs text-[#77796E] dark:text-[#A1A397] font-medium">
            No live sessions in this category
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCards.map((card) => (
            <div
              key={card.id}
              className="bg-white dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-[#D6DCBF] dark:hover:border-[#42563A] transition-all shadow-xs"
            >
              <div>
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3 className="font-bold text-sm font-bricolage text-[#292907] dark:text-[#F8F7F0] leading-snug">
                    {card.title}
                  </h3>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${statusBadgeStyles[card.badgeType]
                      }`}
                  >
                    {card.badgeText}
                  </span>
                </div>
                <p className="text-xs text-[#77796E] dark:text-[#A1A397] font-medium">{card.timeText}</p>
              </div>
              <div className="flex justify-end items-center gap-2 pt-3 border-t border-[#F2F1EA] dark:border-[#2A3624]">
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
                {canDelete(card.id) && (
                  <button
                    type="button"
                    onClick={() => handleDeleteRequest(card)}
                    className="px-3 py-2 flex items-center gap-1.5 border border-[#E8E6DC] dark:border-[#2A3624] text-[#A1553B] dark:text-[#D98A6C] text-xs font-bold rounded-xl hover:bg-[#FBF3EF] dark:hover:bg-[#2A1D16] hover:border-[#E4C4B3] dark:hover:border-[#4A3326] transition-colors cursor-pointer"
                    title={t("liveClasses.delete")}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {t("liveClasses.delete")}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      {scheduleOpen && (
        <ScheduleLiveClassModal
          courses={courses}
          creating={creating}
          onClose={() => setScheduleOpen(false)}
          onSubmit={handleCreateSubmit}
        />
      )}

      {joinInfo && !inAppStudioOpen && (
        <JoinInfoModal
          joinInfo={joinInfo}
          onClose={() => setJoinInfo(null)}
          onOpenRoom={openRoom}
          onLaunchInApp={() => setInAppStudioOpen(true)}
        />
      )}

      {joinInfo && inAppStudioOpen && (
        <LiveKitProductionRoom
          joinInfo={joinInfo}
          sessionTitle={selectedSessionTitle}
          onClose={() => {
            setInAppStudioOpen(false);
            setJoinInfo(null);
          }}
        />
      )}

      <ConfirmDialog
        open={!!sessionToDelete}
        title={t("liveClasses.deleteTitle")}
        highlightText={sessionToDelete?.title}
        message={t("liveClasses.deleteMessage")}
        confirmLabel={t("liveClasses.deleteConfirmLabel")}
        cancelLabel={t("liveClasses.cancel")}
        isPending={deletePending}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </div>
  );
}
