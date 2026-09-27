"use client";

import React, { useState } from "react";
import { Bell, RefreshCw, Send } from "lucide-react";
import { useAdminNotificationsStore } from "@/stores/admin/useAdminNotificationsStore";

interface NotificationsHeaderProps {
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export function NotificationsHeader({ onRefresh, isRefreshing = false }: NotificationsHeaderProps) {
  const { sendBroadcast } = useAdminNotificationsStore();
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [channel, setChannel] = useState<"EMAIL" | "SMS" | "PUSH">("EMAIL");

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) return;
    await sendBroadcast(title, body, channel);
    setTitle("");
    setBody("");
    setShowModal(false);
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#E8E6DC] dark:border-[#2A2F22]">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#D9A441]/15 text-[#D9A441]">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope">
                Notification Center & Messaging
              </h1>
              <p className="text-xs text-[#7E8272] dark:text-[#A6A89B] mt-0.5">
                Broadcast announcements across Email, Ethio Telecom SMS, and real-time mobile push channels.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] text-xs font-medium text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F0EEE6] dark:hover:bg-[#20271C] transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-[#D9A441]" : ""}`} />
            <span>Refresh</span>
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#30402C] hover:bg-[#40572D] text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <Send className="w-3.5 h-3.5 text-[#D9A441]" />
            <span>Dispatch Broadcast</span>
          </button>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <form onSubmit={handleSend} className="relative z-10 w-full max-w-md bg-white dark:bg-[#1E2419] rounded-2xl p-6 border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-[#292907] dark:text-[#ECE9DD]">Dispatch New Announcement</h3>
            <div>
              <label className="text-[11px] font-bold text-[#7E8272] uppercase block mb-1">Target Channel</label>
              <select value={channel} onChange={(e) => setChannel(e.target.value as "EMAIL" | "SMS" | "PUSH")} className="w-full p-2 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs">
                <option value="EMAIL">Email Announcement</option>
                <option value="SMS">Ethio Telecom / Telebirr SMS</option>
                <option value="PUSH">Real-time Push Notification</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#7E8272] uppercase block mb-1">Subject / Header</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="e.g. Schedule Update for Feast of Meskel" className="w-full p-2 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs" />
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#7E8272] uppercase block mb-1">Message Body</label>
              <textarea value={body} onChange={(e) => setBody(e.target.value)} required rows={3} placeholder="Compose notification text..." className="w-full p-2 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowModal(false)} className="px-3 py-1.5 rounded-lg border text-xs text-[#7E8272]">Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded-lg bg-[#30402C] text-white text-xs font-bold">Dispatch</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
