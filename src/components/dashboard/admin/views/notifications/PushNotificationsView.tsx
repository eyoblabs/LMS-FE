"use client";

import React, { useEffect } from "react";
import { useAdminNotificationsStore } from "@/stores/admin/useAdminNotificationsStore";
import { NotificationsSubViewSkeleton } from "./NotificationsSubViewSkeleton";
import { Bell, CheckCircle2, Radio, Trash2 } from "lucide-react";

export function PushNotificationsView() {
  const { pushBroadcasts, fetchPush, deleteNotification, isLoading } = useAdminNotificationsStore();

  useEffect(() => {
    fetchPush();
  }, [fetchPush]);

  if (isLoading && pushBroadcasts.length === 0) {
    return <NotificationsSubViewSkeleton />;
  }

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">Web & Mobile Real-time Push</h3>
          <p className="text-xs text-[#7E8272]">Instant LiveKit alerts, in-app badges, and progressive web app push notifications.</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center gap-1.5">
          <Radio className="w-3 h-3 text-emerald-600 animate-pulse" /> WebSocket Cluster Online
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Title & Content</th>
              <th className="py-3 px-4">Target Audience</th>
              <th className="py-3 px-4">Click / Engagement Rate</th>
              <th className="py-3 px-4">Broadcast Time</th>
              <th className="py-3 px-4">Channel Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
            {pushBroadcasts.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-[#7E8272]">
                  No push broadcasts dispatched yet. Use &ldquo;Dispatch Broadcast&rdquo; to send a push alert.
                </td>
              </tr>
            ) : (
              pushBroadcasts.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[#292907] dark:text-[#ECE9DD] flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-[#D9A441]" /> {p.title}
                    </div>
                    <div className="text-[11px] text-[#7E8272] pl-5">{p.body}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#30402C]/10 text-[#30402C] dark:text-[#A3B88C]">{p.targetAudience}</span>
                  </td>
                  <td className="py-3 px-4 font-bold text-emerald-600">{p.clickRate}%</td>
                  <td className="py-3 px-4 text-[#7E8272]">{new Date(p.sentAt).toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600">
                      <CheckCircle2 className="w-3 h-3" /> Pushed
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => void deleteNotification(p.id)}
                      title="Delete"
                      className="p-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] hover:bg-red-50 dark:hover:bg-red-950/20 hover:border-red-200 dark:hover:border-red-900/40 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-[#7E8272] hover:text-red-500" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
