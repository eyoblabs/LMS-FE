"use client";

import React, { useEffect } from "react";
import { AvatarGroup } from "@/components/ui/avatar";
import { useTeacherLiveClassesStore, useTeacherSettingsStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { TeacherView } from "@/data/data";

interface TeacherSchedulePanelProps {
  onSelectView: (view: TeacherView) => void;
}

export const TeacherSchedulePanel = ({ onSelectView }: TeacherSchedulePanelProps) => {
  const { liveClasses, isLoading, fetchLiveClasses } = useTeacherLiveClassesStore();
  const notifications = useTeacherSettingsStore((s) => s.notifications);
  const { t, language } = useI18n();

  useEffect(() => {
    fetchLiveClasses();
  }, [fetchLiveClasses]);

  // Soonest session first — scheduled before live ones so "up next" leads.
  const sorted = [...liveClasses].sort(
    (a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
  );
  const firstClass =
    sorted.find((c) => c.status === "Scheduled" || c.status === "Live") ?? null;

  // Real activity feed — the same notification stream that feeds the banner
  // and the bell, kept live by the websocket bridge.
  const recentActivity = notifications.slice(0, 4);

  return (
    <div className="card live-panel bg-white border border-[#E8E6DC] rounded-xl p-5">
      {/* HEADER */}
      <div className="panel-heading flex justify-between items-center mb-4">
        <div>
          <span className="dash-eyebrow text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
            {t("dash.todaysSchedule")}
          </span>
          <h3 className="text-base font-bold font-bricolage text-[#292907]">{t("dash.liveClassesPanel")}</h3>
        </div>
        <button
          type="button"
          className="text-xs font-bold text-[#52683B] hover:underline"
          onClick={() => onSelectView("live-classes")}
        >
          {t("dash.viewCalendar")} →
        </button>
      </div>

      {/* NEXT / LIVE SESSION */}
      {isLoading && liveClasses.length === 0 ? (
        <div className="bg-[#FAFBF5] border border-[#E3E5D8] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-3">
          <div className="min-w-15 space-y-1">
            <div className="h-6 w-14 rounded shimmer-strong" />
            <div className="h-2.5 w-10 rounded shimmer" />
          </div>
          <div className="hidden sm:block w-0.5 h-12 bg-[#E8E6DC] rounded" />
          <div className="flex-1 space-y-2 w-full">
            <div className="h-4 w-16 rounded-full shimmer" />
            <div className="h-4 w-44 rounded shimmer-medium" />
            <div className="h-3 w-24 rounded shimmer" />
          </div>
          <div className="h-8 w-24 rounded-lg shimmer-medium self-end sm:self-center" />
        </div>
      ) : firstClass ? (
        <div className="live-session bg-linear-to-r from-[#FDFDF7] to-[#F5F7EC] border border-[#E3E5D8] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-3">
          <div className="session-time min-w-15">
            <b className="font-bricolage text-xl text-[#292907] block leading-none">
              {new Date(firstClass.scheduledAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </b>
            {firstClass.durationMinutes > 0 && (
              <span className="text-[9px] text-[#7B8175] font-semibold mt-1 block uppercase">
                {firstClass.durationMinutes} {t("dashboard.minUnit")}
              </span>
            )}
          </div>
          <div className="session-rule hidden sm:block w-0.5 h-12 bg-brand-gold rounded" />
          <div className="session-content flex-1">
            <span className="status-chip text-[9px] font-extrabold bg-[#E0ECD7] text-[#477337] px-2 py-0.5 rounded-full tracking-wider uppercase">
              {firstClass.status.toUpperCase()}
            </span>
            <b className="font-bricolage text-sm text-[#292907] block mt-1">{firstClass.title}</b>
            {firstClass.attendees && firstClass.attendees.length > 0 && (
              <p className="text-xs text-[#737669] mt-0.5">
                {t("dash.participants", {
                  n: firstClass.attendees.length,
                  s: firstClass.attendees.length === 1 ? "" : "s",
                })}
              </p>
            )}
            {firstClass.attendees && firstClass.attendees.length > 0 && (
              <div className="session-people flex mt-2">
                <AvatarGroup
                  avatars={firstClass.attendees.map((a) => ({
                    src: a.avatarUrl,
                    alt: a.initials,
                    fallback: a.initials,
                  }))}
                />
              </div>
            )}
          </div>
          <button
            type="button"
            className="cta px-4 py-2 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors self-end sm:self-center"
            onClick={() => onSelectView("live-classes")}
          >
            {t("dash.joinRoom")}
          </button>
        </div>
      ) : (
        <div className="border border-dashed border-[#D6DCBF] rounded-xl p-6 text-center mb-3">
          <p className="text-xs font-semibold text-[#292907]">{t("dash.noLiveClasses")}</p>
          <p className="text-xs text-[#77796E] mt-1">{t("dash.sessionsAppearHere")}</p>
        </div>
      )}

      {/* RECENT ACTIVITY */}
      <div className="mt-6 pt-4 border-t border-[#EFEEE7]">
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-bold text-xs uppercase tracking-wider text-[#66705B]">{t("dash.recentActivity")}</h4>
          <span className="text-[10px] text-gray-400 font-semibold">{t("dash.realtimeFeed")}</span>
        </div>
        {recentActivity.length === 0 ? (
          <p className="text-xs text-[#77796E] py-2">{t("dash.noRecentActivity")}</p>
        ) : (
          <div className="space-y-3">
            {recentActivity.map((act) => (
              <div key={act.id} className="flex justify-between items-center gap-4 text-xs">
                <span className="text-[#292907] font-medium truncate">{act.title}</span>
                <span className="text-[10px] text-gray-400 shrink-0">
                  {language === "am" ? act.time : act.time}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
