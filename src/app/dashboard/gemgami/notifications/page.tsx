"use client";

import React, { useEffect } from "react";
import { Bell, CheckCheck, Clock, ShieldCheck, Video, MessageSquare, Inbox, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { useGemgamiNotificationsStore } from "@/stores/gemgami/useGemgamiNotificationsStore";
import { useI18n } from "@/i18n";

export default function GemgamiNotificationsPage() {
  const { t } = useI18n();
  const {
    notifications,
    unreadCount,
    isLoading,
    fetchNotifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useGemgamiNotificationsStore();

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsRead();
      toast.success(t("gemgamiNotifications.markAllSuccess"));
    } catch {
      toast.error(t("gemgamiTeachers.actionFailed"));
    }
  };

  const handleMarkSingleRead = async (id: string) => {
    await markNotificationRead(id);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "live":
        return <Video className="w-4 h-4 text-blue-600" />;
      case "discussion":
        return <MessageSquare className="w-4 h-4 text-amber-600" />;
      case "signature":
        return <ShieldCheck className="w-4 h-4 text-emerald-600" />;
      default:
        return <Inbox className="w-4 h-4 text-[#30402C] dark:text-[#D9A441]" />;
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#30402C] dark:text-[#D9A441]">
              <Bell className="w-5 h-5" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiNotifications.pageTitle")}
            </h1>
          </div>
          <p className="text-xs text-[#77796E] dark:text-[#A8AB9D]">
            {t("gemgamiNotifications.pageSubtitle")}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchNotifications}
            disabled={isLoading}
            className="p-2 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          </button>
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 flex items-center gap-1.5 transition-colors"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            {t("gemgamiNotifications.markAllRead")}
          </button>
        </div>
      </div>

      {unreadCount > 0 && (
        <div className="flex items-center justify-between p-3.5 px-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-800 dark:text-amber-200">
          <span>
            {t("gemgamiNotifications.unreadBanner", { count: unreadCount })}
          </span>
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="text-xs font-semibold underline hover:no-underline cursor-pointer"
          >
            {t("gemgamiNotifications.markAllRead")}
          </button>
        </div>
      )}

      {/* Notifications List */}
      <div className="space-y-3">
        {notifications.length > 0 ? (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => !n.isRead && handleMarkSingleRead(n.id)}
              className={`p-4 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                n.isRead
                  ? "bg-white dark:bg-[#1A2318] border-[#E8E6DC] dark:border-[#2A2F22]"
                  : "bg-amber-50/50 dark:bg-amber-950/15 border-amber-200/80 dark:border-amber-900/40 shadow-xs"
              }`}
            >
              <div className="p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] border border-[#E8E6DC] dark:border-[#2A2F22] shrink-0">
                {getIcon(n.type)}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD]">{n.title}</h4>
                  <span className="text-[10px] text-[#77796E] dark:text-[#A8AB9D] flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />
                    {new Date(n.timestamp).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] leading-relaxed">{n.message}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#77796E] dark:text-[#A8AB9D]">
            {t("gemgamiNotifications.noNotifications")}
          </div>
        )}
      </div>
    </div>
  );
}
