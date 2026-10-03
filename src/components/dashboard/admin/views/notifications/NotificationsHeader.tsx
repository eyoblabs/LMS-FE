"use client";

import React, { useState } from "react";
import { Bell, RefreshCw, Send, CheckCheck, Users, GraduationCap, BookOpen, Loader2 } from "lucide-react";
import { useAdminNotificationsStore } from "@/stores/admin/useAdminNotificationsStore";

interface NotificationsHeaderProps {
  onRefresh: () => void;
  isRefreshing?: boolean;
}

type Audience = "everyone" | "all_students" | "all_teachers";
type Channel = "EMAIL" | "SMS" | "PUSH" | "IN_APP";

const AUDIENCE_OPTIONS: { value: Audience; label: string; description: string; icon: React.ReactNode }[] = [
  { value: "everyone", label: "Everyone", description: "All active users on the platform", icon: <Users className="w-4 h-4" /> },
  { value: "all_students", label: "All Students", description: "All enrolled students", icon: <GraduationCap className="w-4 h-4" /> },
  { value: "all_teachers", label: "All Teachers", description: "All registered teachers", icon: <BookOpen className="w-4 h-4" /> },
];

const CHANNEL_OPTIONS: { value: Channel; label: string }[] = [
  { value: "EMAIL", label: "📧 Email" },
  { value: "SMS", label: "💬 SMS" },
  { value: "PUSH", label: "🔔 Push Notification" },
  { value: "IN_APP", label: "📱 In-App" },
];

export function NotificationsHeader({ onRefresh, isRefreshing = false }: NotificationsHeaderProps) {
  const { sendBroadcast, unreadCount, markAllAsRead } = useAdminNotificationsStore();
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [channel, setChannel] = useState<Channel>("EMAIL");
  const [audience, setAudience] = useState<Audience>("everyone");
  const [isSending, setIsSending] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim() || isSending) return;
    setIsSending(true);
    try {
      await sendBroadcast(title.trim(), body.trim(), channel, audience);
      setTitle("");
      setBody("");
      setChannel("EMAIL");
      setAudience("everyone");
      setShowModal(false);
    } finally {
      setIsSending(false);
    }
  };

  const selectedAudience = AUDIENCE_OPTIONS.find((a) => a.value === audience);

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
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => void markAllAsRead()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8DFC4] dark:border-[#333A2E] bg-[#F6F1E2]/60 dark:bg-[#20271A] hover:bg-[#F6F1E2] text-xs font-semibold text-[#8A6D1F] dark:text-[#D9A441] transition-colors cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark all read</span>
            </button>
          )}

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
            <span>Broadcast</span>
          </button>
        </div>
      </div>

      {/* Broadcast Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <form
            onSubmit={handleSend}
            className="relative z-10 w-full max-w-lg bg-white dark:bg-[#1E2419] rounded-2xl border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 pt-5 pb-4 border-b border-[#E8E6DC] dark:border-[#2A2F22]">
              <h3 className="text-base font-bold text-[#292907] dark:text-[#ECE9DD]">
                Broadcast Notification
              </h3>
              <p className="text-[11px] text-[#7E8272] mt-0.5">
                Send a notification to a group of users. Each user will receive their own copy.
              </p>
            </div>

            <div className="px-6 py-4 space-y-4">
              {/* Audience Selector */}
              <div>
                <label className="text-[11px] font-bold text-[#7E8272] uppercase block mb-2">
                  Who should receive this?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {AUDIENCE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setAudience(opt.value)}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center cursor-pointer ${
                        audience === opt.value
                          ? "border-[#30402C] bg-[#30402C]/8 dark:border-[#A3B88C] dark:bg-[#A3B88C]/10"
                          : "border-[#E8E6DC] dark:border-[#2A2F22] hover:border-[#D9A441]/40"
                      }`}
                    >
                      <span className={audience === opt.value ? "text-[#30402C] dark:text-[#A3B88C]" : "text-[#7E8272]"}>
                        {opt.icon}
                      </span>
                      <span className={`text-[11px] font-bold ${audience === opt.value ? "text-[#292907] dark:text-[#ECE9DD]" : "text-[#7E8272]"}`}>
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>
                {selectedAudience && (
                  <p className="text-[10px] text-[#7E8272] mt-1.5 pl-1">
                    → {selectedAudience.description}
                  </p>
                )}
              </div>

              {/* Channel */}
              <div>
                <label className="text-[11px] font-bold text-[#7E8272] uppercase block mb-1">
                  Delivery Channel
                </label>
                <select
                  value={channel}
                  onChange={(e) => setChannel(e.target.value as Channel)}
                  className="w-full p-2 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD]"
                >
                  {CHANNEL_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              {/* Subject */}
              <div>
                <label className="text-[11px] font-bold text-[#7E8272] uppercase block mb-1">
                  Subject
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  placeholder="e.g. Schedule Update for Feast of Meskel"
                  className="w-full p-2 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#A6A89B]"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-[11px] font-bold text-[#7E8272] uppercase block mb-1">
                  Message
                </label>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  required
                  rows={3}
                  placeholder="Compose notification text..."
                  className="w-full p-2 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#A6A89B] resize-none"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/50 dark:bg-[#121610]/50">
              <p className="text-[10px] text-[#7E8272]">
                This will send to <span className="font-bold text-[#292907] dark:text-[#ECE9DD]">{selectedAudience?.label}</span> via <span className="font-bold text-[#292907] dark:text-[#ECE9DD]">{CHANNEL_OPTIONS.find(c => c.value === channel)?.label}</span>
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-3 py-1.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#7E8272] hover:bg-[#F0EEE6] dark:hover:bg-[#20271C] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSending || !title.trim() || !body.trim()}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#30402C] hover:bg-[#40572D] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold transition-colors"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Broadcast</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
