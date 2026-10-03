"use client";

import React, { useState } from "react";
import { useAdminNotificationsStore } from "@/stores/admin/useAdminNotificationsStore";
import { NotificationsSubViewSkeleton } from "./NotificationsSubViewSkeleton";
import { NotificationRecord, NotificationChannel } from "@/types/admin/notifications";
import { Eye, Mail, MessageSquare, Bell, Search, ChevronLeft, ChevronRight, CheckCheck, Trash2 } from "lucide-react";

interface NotificationsTableProps {
  onSelect: (n: NotificationRecord) => void;
}

export function NotificationsTable({ onSelect }: NotificationsTableProps) {
  const {
    notifications,
    search,
    channelFilter,
    unreadCount,
    setSearch,
    setChannelFilter,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    isLoading,
  } = useAdminNotificationsStore();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const handleInspect = (n: NotificationRecord) => {
    if (!n.isRead) void markAsRead(n.id);
    onSelect(n);
  };

  if (isLoading && notifications.length === 0) return <NotificationsSubViewSkeleton />;

  const filtered = notifications.filter((n) => {
    const matchesChannel = channelFilter === "ALL" || n.channel === channelFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !search ||
      n.userEmail.toLowerCase().includes(q) ||
      n.title.toLowerCase().includes(q) ||
      n.body.toLowerCase().includes(q);
    return matchesChannel && matchesSearch;
  });

  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const getChannelBadge = (ch: string) => {
    if (ch === "EMAIL") return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-600"><Mail className="w-3 h-3" /> EMAIL</span>;
    if (ch === "SMS") return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-[#D9A441]/15 text-[#D9A441]"><MessageSquare className="w-3 h-3" /> SMS</span>;
    if (ch === "PUSH") return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-[#30402C]/10 text-[#30402C] dark:text-[#A3B88C]"><Bell className="w-3 h-3" /> PUSH</span>;
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/10 text-purple-600">IN-APP</span>;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#7E8272] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notifications by recipient email or subject..."
            className="w-full pl-9 pr-3.5 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
          />
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => void markAllAsRead()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8DFC4] dark:border-[#333A2E] bg-[#F6F1E2]/60 dark:bg-[#20271A] hover:bg-[#F6F1E2] text-xs font-semibold text-[#8A6D1F] dark:text-[#D9A441] transition-colors cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark all read</span>
            </button>
          )}
          <select
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value as NotificationChannel | "ALL")}
            className="px-2.5 py-1.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs"
          >
            <option value="ALL">All Channels</option>
            <option value="EMAIL">Email Only</option>
            <option value="SMS">SMS Only</option>
            <option value="PUSH">Push Only</option>
            <option value="IN_APP">In-App Only</option>
          </select>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Recipient</th>
              <th className="py-3 px-4">Channel</th>
              <th className="py-3 px-4">Title & Excerpt</th>
              <th className="py-3 px-4">Dispatched At</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-[#7E8272]">No notifications found.</td>
              </tr>
            ) : (
              paginated.map((n) => (
                <tr key={n.id} className={`hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50 ${!n.isRead ? "bg-[#FAF7EE]/50 dark:bg-[#20271A]/40" : ""}`}>
                  <td className="py-3 px-4 font-semibold text-[#292907] dark:text-[#ECE9DD]">{n.userEmail}</td>
                  <td className="py-3 px-4">{getChannelBadge(n.channel)}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      {!n.isRead && <span className="w-2 h-2 rounded-full bg-[#D9A441] shrink-0" title="Unread" />}
                      <span className={`font-semibold ${!n.isRead ? "text-[#292907] dark:text-[#ECE9DD]" : "text-[#55574F] dark:text-[#C5C8BC]"}`}>
                        {n.title}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#7E8272] truncate max-w-sm pl-3.5">{n.body}</div>
                  </td>
                  <td className="py-3 px-4 text-[#7E8272]">{new Date(n.createdAt).toLocaleDateString()}</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => handleInspect(n)} title="Inspect" className="p-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] hover:bg-[#F0EEE6] dark:hover:bg-[#20271C] cursor-pointer transition-colors">
                        <Eye className="w-3.5 h-3.5 text-[#7E8272]" />
                      </button>
                      <button onClick={() => void deleteNotification(n.id)} title="Delete" className="p-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] hover:bg-red-50 dark:hover:bg-red-950/20 hover:border-red-200 dark:hover:border-red-900/40 cursor-pointer transition-colors">
                        <Trash2 className="w-3.5 h-3.5 text-[#7E8272] hover:text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="flex items-center justify-between px-4 py-3 border-t border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#7E8272]">
          <span>Showing {paginated.length} of {filtered.length} notifications</span>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1 rounded border disabled:opacity-40"><ChevronLeft className="w-4 h-4" /></button>
            <span className="px-2 font-medium">Page {currentPage} of {totalPages}</span>
            <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-1 rounded border disabled:opacity-40"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
