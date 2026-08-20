"use client";

import React, { useState, useEffect } from "react";
import { Plus, AlertTriangle, CheckCircle2, ClipboardList, Users, CheckCheck } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherSettingsStore } from "@/stores/teacher";

interface TeacherNotificationsViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

interface NotificationItem {
  id: string;
  type: "warning" | "success" | "submission" | "enrollment";
  title: string;
  description: string;
  time: string;
  category: "Announcements" | "Messages" | "Email" | "Push";
  isRead?: boolean;
}

const fallbackNotifications: NotificationItem[] = [
  {
    id: "n-1",
    type: "warning",
    title: "Course returned for revision",
    description:
      'Gemgami requested changes to "ስነ ምግባር — Christian Ethics": clarify Module 2 sourcing.',
    time: "5 hours ago",
    category: "Announcements",
  },
  {
    id: "n-2",
    type: "success",
    title: "Course approved",
    description: '"Ge’ez Language — Level 1" has been approved and published.',
    time: "1 day ago",
    category: "Announcements",
  },
  {
    id: "n-3",
    type: "submission",
    title: "New submission",
    description: 'Bereket Assefa submitted "Qene Meter Analysis".',
    time: "2 days ago",
    category: "Announcements",
  },
  {
    id: "n-4",
    type: "enrollment",
    title: "New enrollment",
    description: '12 new students enrolled in "Ge’ez Language — Level 1" this week.',
    time: "5 days ago",
    category: "Announcements",
  },
];

export function TeacherNotificationsView({ onOpenModal }: TeacherNotificationsViewProps) {
  const [activeTab, setActiveTab] = useState<"Announcements" | "Messages" | "Email" | "Push">(
    "Announcements"
  );

  const { notifications: apiNotifications, unreadCount, isLoading, fetchNotifications, markNotificationRead, markAllNotificationsRead } = useTeacherSettingsStore();

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const itemsToDisplay = apiNotifications && apiNotifications.length > 0
    ? apiNotifications
    : fallbackNotifications;

  const getIcon = (type: NotificationItem["type"]) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-[#77796E]" />;
      case "success":
        return <CheckCircle2 className="w-4 h-4 text-[#77796E]" />;
      case "submission":
        return <ClipboardList className="w-4 h-4 text-[#77796E]" />;
      case "enrollment":
        return <Users className="w-4 h-4 text-[#77796E]" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-[#77796E]" />;
    }
  };

  const filteredItems = itemsToDisplay.filter((item) => {
    if (activeTab === "Announcements") return true;
    return item.category === activeTab;
  });

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER SECTION */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            Notifications
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            Announcements, direct messages, email, and push notification preferences.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              type="button"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#38452E] border border-[#D8D8CC] bg-white rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={markAllNotificationsRead}
            >
              <CheckCheck className="w-4 h-4" />
              Mark all as read
            </button>
          )}
          <button
            type="button"
            className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
            onClick={() => onOpenModal?.("success")}
          >
            <Plus className="w-4 h-4" />
            New Announcement
          </button>
        </div>
      </section>

      {/* UNREAD SUMMARY */}
      {unreadCount > 0 && (
        <div className="flex items-center justify-between bg-[#E6EAD7] border border-[#D6DCBF] rounded-xl px-4 py-3 text-xs">
          <span className="text-[#35462C] font-bold">
            {unreadCount} unread notification{unreadCount === 1 ? "" : "s"}
          </span>
          <button
            type="button"
            className="font-bold text-[#40572D] hover:underline cursor-pointer"
            onClick={markAllNotificationsRead}
          >
            Mark all as read
          </button>
        </div>
      )}

      {/* TOP TABS */}
      <div className="border-b border-[#E8E6DC] flex gap-6 text-xs font-semibold mt-10">
        {(["Announcements", "Messages", "Email", "Push"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            className={`pb-3 transition-colors cursor-pointer ${activeTab === tab
                ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                : "text-[#77796E] hover:text-[#292907]"
              }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {isLoading && (
        <div className="flex justify-center items-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent"></div>
        </div>
      )}

      {/* NOTIFICATIONS LIST */}
      <div className="bg-white border border-[#E8E6DC] rounded-xl divide-y divide-[#EFEEE7]">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => !item.isRead && markNotificationRead(item.id)}
              className={`p-4 sm:p-5 flex items-start gap-3.5 transition-colors cursor-pointer ${!item.isRead ? "bg-[#F7F8F1]" : "hover:bg-[#FAFBF5]"}`}
            >
              <div className="w-8 h-8 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center shrink-0 mt-0.5">
                {getIcon(item.type)}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className={`text-xs font-bricolage text-[#292907] ${!item.isRead ? "font-bold" : "font-semibold"}`}>
                    {item.title}
                  </h3>
                  {!item.isRead && <span className="w-2 h-2 rounded-full bg-[#D9A441] shrink-0" />}
                </div>
                <p className="text-xs text-[#77796E] leading-relaxed">{item.description}</p>
                <span className="text-[10px] text-[#A1A397] block pt-1">{item.time}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-xs text-[#77796E]">
            No {activeTab.toLowerCase()} notifications at this time.
          </div>
        )}
      </div>
    </div>
  );
}
