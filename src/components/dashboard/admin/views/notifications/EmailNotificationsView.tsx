"use client";

import React, { useEffect } from "react";
import { useAdminNotificationsStore } from "@/stores/admin/useAdminNotificationsStore";
import { NotificationsSubViewSkeleton } from "./NotificationsSubViewSkeleton";
import { Mail, CheckCircle2, Trash2 } from "lucide-react";

export function EmailNotificationsView() {
  const { campaigns, fetchCampaigns, deleteNotification, isLoading } = useAdminNotificationsStore();

  useEffect(() => {
    fetchCampaigns();
  }, [fetchCampaigns]);

  if (isLoading && campaigns.length === 0) {
    return <NotificationsSubViewSkeleton />;
  }

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">Email Broadcasts & Campaigns</h3>
          <p className="text-xs text-[#7E8272]">Dispatched announcements via SendGrid / Postmark SMTP relay with engagement tracking.</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600">
          SMTP Relay Active
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Subject</th>
              <th className="py-3 px-4">Recipient Group</th>
              <th className="py-3 px-4">Total Sent</th>
              <th className="py-3 px-4">Open Rate</th>
              <th className="py-3 px-4">Dispatched At</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
            {campaigns.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-[#7E8272]">
                  No email campaigns dispatched yet. Use &ldquo;Dispatch Broadcast&rdquo; to send an announcement.
                </td>
              </tr>
            ) : (
              campaigns.map((c) => (
                <tr key={c.id} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                  <td className="py-3 px-4 font-semibold text-[#292907] dark:text-[#ECE9DD]">
                    <div className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#556B3A]" /> {c.subject}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#D9A441]/10 text-[#D9A441]">{c.recipientGroup}</span>
                  </td>
                  <td className="py-3 px-4 font-bold text-[#292907] dark:text-[#ECE9DD]">{c.sentCount} Recipients</td>
                  <td className="py-3 px-4 font-bold text-emerald-600">{c.openRate}%</td>
                  <td className="py-3 px-4 text-[#7E8272]">{new Date(c.sentAt).toLocaleDateString()}</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600">
                      <CheckCircle2 className="w-3 h-3" /> {c.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => void deleteNotification(c.id)}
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
