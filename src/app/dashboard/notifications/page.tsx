"use client";

import React, { useEffect, useState, useMemo } from "react";
import { Bell, CheckCheck, BookOpen, Award, Info } from "lucide-react";
import axiosInstance from "@/lib/axios";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import BrandSplash from "@/components/ui/brand-splash";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n";
import { useStudentNotificationsStore } from "@/stores/student/useStudentNotificationsStore";

interface StudentNotification {
  id: string;
  type: string;
  title: string;
  body: string;
  isRead?: boolean;
  createdAt?: string;
}

export default function StudentNotificationsPage() {
  const { ready, allowed } = useRoleGuard(["student", "committee", "admission"]);
  const { language } = useI18n();
  const fetchUnreadCount = useStudentNotificationsStore((s) => s.fetchUnreadCount);
  const [notifications, setNotifications] = useState<StudentNotification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  useEffect(() => {
    if (!ready || !allowed) return;
    let cancelled = false;
    axiosInstance.get<StudentNotification[]>("/api/student/notifications")
      .then((res) => {
        if (!cancelled) {
          setNotifications(Array.isArray(res.data) ? res.data : []);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setNotifications([]);
          setIsLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, [ready, allowed]);

  const markAsRead = async (id: string) => {
    try {
      await axiosInstance.post(`/api/student/notifications/${id}/read`);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
      fetchUnreadCount();
    } catch (e) {
      console.error(e);
    }
  };

  const markAllRead = async () => {
    try {
      await axiosInstance.post("/api/student/notifications/read-all");
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      fetchUnreadCount();
    } catch (e) {
      console.error(e);
    }
  };

  const filtered = useMemo(() => {
    if (filter === "unread") return notifications.filter((n) => !n.isRead);
    return notifications;
  }, [notifications, filter]);

  const unreadCount = useMemo(() => notifications.filter((n) => !n.isRead).length, [notifications]);

  if (!ready || !allowed) return <BrandSplash className="min-h-[80vh]" />;

  const isAm = language === "am";

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bricolage font-bold text-[#1A2016] dark:text-[#ECF0E7]">
            {isAm ? "ማሳወቂያዎች" : "Notifications"}
          </h1>
          <p className="text-xs sm:text-sm text-[#707669] dark:text-[#A4AB9D] mt-1">
            {isAm ? "የትምህርት፣ የምዘና እና የውይይት ወቅታዊ መረጃዎችን ይከታተሉ።" : "Stay updated with your courses, assignment feedback, and discussions."}
          </p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#1E261B] text-[#30402C] dark:text-[#A3B88C] border border-[#E8E6DC] dark:border-[#2A3624] hover:bg-[#F5F4EE] shadow-2xs">
            <CheckCheck className="w-4 h-4 text-[#D9A441]" /> Mark all as read
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 border-b border-[#E8E6DC] dark:border-[#2A3624] pb-3">
        <button onClick={() => setFilter("all")} className={cn("px-3.5 py-1.5 rounded-full text-xs font-semibold transition", filter === "all" ? "bg-[#30402C] text-white" : "bg-white/80 dark:bg-[#1E261B] text-[#707669] hover:bg-[#F5F4EE]")}>
          All ({notifications.length})
        </button>
        <button onClick={() => setFilter("unread")} className={cn("px-3.5 py-1.5 rounded-full text-xs font-semibold transition flex items-center gap-1.5", filter === "unread" ? "bg-[#30402C] text-white" : "bg-white/80 dark:bg-[#1E261B] text-[#707669] hover:bg-[#F5F4EE]")}>
          Unread {unreadCount > 0 && <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-[#D9A441] text-[#1A2016]">{unreadCount}</span>}
        </button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="h-20 rounded-2xl bg-white/60 dark:bg-[#182015]/60 border border-[#E8E6DC]/60 p-5 shimmer" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D5D8CC] dark:border-[#2A3624] p-12 text-center bg-white/40 dark:bg-[#182015]/40">
          <Bell className="w-10 h-10 text-[#707669] mx-auto mb-3 opacity-40" />
          <h3 className="text-sm font-bold text-[#1A2016] dark:text-[#ECF0E7]">No notifications</h3>
          <p className="text-xs text-[#707669] dark:text-[#A4AB9D] mt-1">You are all caught up!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div key={item.id} className={cn("p-4 sm:p-5 rounded-2xl border transition flex items-start gap-4", item.isRead ? "bg-white/60 dark:bg-[#182015]/60 border-[#E8E6DC]/70" : "bg-white dark:bg-[#1C2518] border-[#D9A441]/40 shadow-xs")}>
              <div className="p-2.5 rounded-xl bg-[#30402C]/10 text-[#30402C] dark:text-[#A3B88C] shrink-0 mt-0.5">
                {item.type?.includes("CERT") ? <Award className="w-4 h-4 text-[#D9A441]" /> : item.type?.includes("ASSIGN") ? <BookOpen className="w-4 h-4" /> : <Info className="w-4 h-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#1A2016] dark:text-[#ECF0E7] truncate">{item.title}</h4>
                  {!item.isRead && (
                    <button onClick={() => markAsRead(item.id)} className="text-[11px] font-semibold text-[#30402C] dark:text-[#A3B88C] hover:underline shrink-0">
                      Mark read
                    </button>
                  )}
                </div>
                <p className="text-xs text-[#707669] dark:text-[#A4AB9D] mt-1 leading-relaxed">{item.body}</p>
                {item.createdAt && <span className="text-[10px] text-[#A4AB9D] mt-2 block">{new Date(item.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
