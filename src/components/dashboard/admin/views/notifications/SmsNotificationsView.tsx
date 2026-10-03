"use client";

import React, { useEffect } from "react";
import { useAdminNotificationsStore } from "@/stores/admin/useAdminNotificationsStore";
import { NotificationsSubViewSkeleton } from "./NotificationsSubViewSkeleton";
import { MessageSquare, CheckCircle2, Trash2 } from "lucide-react";

export function SmsNotificationsView() {
  const { smsBroadcasts, fetchSms, deleteNotification, isLoading } = useAdminNotificationsStore();

  useEffect(() => {
    fetchSms();
  }, [fetchSms]);

  if (isLoading && smsBroadcasts.length === 0) {
    return <NotificationsSubViewSkeleton />;
  }

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">Ethio Telecom & Telebirr SMS Delivery</h3>
          <p className="text-xs text-[#7E8272]">Direct cellular SMS broadcasts to verified student and candidate mobile devices in Ethiopia.</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#D9A441]/15 text-[#D9A441]">
          Ethio Telecom SMPP Online
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Message Content</th>
              <th className="py-3 px-4">Gateway Provider</th>
              <th className="py-3 px-4">Recipients</th>
              <th className="py-3 px-4">Sent Timestamp</th>
              <th className="py-3 px-4">Delivery Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
            {smsBroadcasts.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-[#7E8272]">
                  No SMS broadcasts dispatched yet. Use &ldquo;Dispatch Broadcast&rdquo; to send SMS.
                </td>
              </tr>
            ) : (
              smsBroadcasts.map((s) => (
                <tr key={s.id} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                  <td className="py-3 px-4 font-medium text-[#292907] dark:text-[#ECE9DD] max-w-sm">
                    <div className="flex items-start gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-[#556B3A] shrink-0 mt-0.5" />
                      <span>{s.message}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#30402C]/10 text-[#30402C] dark:text-[#A3B88C]">{s.provider}</span>
                  </td>
                  <td className="py-3 px-4 font-bold text-[#292907] dark:text-[#ECE9DD]">{s.recipientCount} Phone Numbers</td>
                  <td className="py-3 px-4 text-[#7E8272]">{new Date(s.sentAt).toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600">
                      <CheckCircle2 className="w-3 h-3" /> {s.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => void deleteNotification(s.id)}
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
