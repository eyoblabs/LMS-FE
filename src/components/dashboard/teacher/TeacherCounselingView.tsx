"use client";

import React, { useState, useEffect } from "react";
import { Send, Loader2, MessageSquare, AlertTriangle } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherCounselingStore } from "@/stores/teacher";

interface TeacherCounselingViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

export const TeacherCounselingView = ({ onOpenModal }: TeacherCounselingViewProps) => {
  const [spiritualFatherId, setSpiritualFatherId] = useState("");
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);

  const { messages, isLoading, error, fetchInbox, sendMessage } = useTeacherCounselingStore();

  useEffect(() => {
    fetchInbox();
  }, [fetchInbox]);

  const handleSend = async () => {
    if (!spiritualFatherId.trim() || !content.trim()) return;
    setSending(true);
    const ok = await sendMessage(Number(spiritualFatherId.trim()), content.trim());
    setSending(false);
    if (ok) {
      setContent("");
    }
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            Counseling
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            End-to-end encrypted spiritual counseling messages.
          </p>
        </div>
      </section>

      {error && (
        <div className="flex items-center gap-2 bg-[#F8E3E3] border border-[#F0C8C0] text-[#A33A2C] rounded-xl px-4 py-3 text-xs font-bold">
          <AlertTriangle className="w-4 h-4" />
          {error}
        </div>
      )}

      {isLoading && (
        <div className="flex justify-center items-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent"></div>
        </div>
      )}

      {/* SEND FORM */}
      <div className="bg-white border border-[#E8E6DC] rounded-xl p-4 sm:p-5">
        <h2 className="text-sm font-bold font-bricolage text-[#292907] mb-3">New message</h2>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">Spiritual father user ID</label>
            <input
              type="number"
              value={spiritualFatherId}
              onChange={(e) => setSpiritualFatherId(e.target.value)}
              placeholder="e.g. 3"
              className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">Message</label>
            <textarea
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your message…"
              className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744] resize-none"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer disabled:opacity-50"
              disabled={sending || !spiritualFatherId.trim() || !content.trim()}
              onClick={handleSend}
            >
              {sending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              Send message
            </button>
          </div>
        </div>
      </div>

      {/* INBOX */}
      <div className="space-y-3">
        {!isLoading && messages.length === 0 && (
          <div className="py-12 text-center text-xs text-[#77796E] bg-white border border-dashed border-[#D8D8CC] rounded-xl">
            No counseling messages yet.
          </div>
        )}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className="bg-white border border-[#E8E6DC] rounded-xl p-4 sm:p-5 flex items-start gap-3.5 hover:border-[#D6DCBF] transition-all"
          >
            <div className="w-9 h-9 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center shrink-0">
              <MessageSquare className="w-4 h-4 text-[#30402C]" />
            </div>
            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-center gap-2">
                <b className="text-xs text-[#292907]">
                  {msg.student?.name || msg.spiritualFather?.name || "Counseling"}
                </b>
                {!msg.isRead && <span className="w-2 h-2 rounded-full bg-brand-gold shrink-0" />}
              </div>
              <p className="text-xs text-[#4A4C40] leading-relaxed break-words">{msg.content}</p>
              <span className="text-[10px] text-[#A1A397] block">
                {msg.createdAt ? new Date(msg.createdAt).toLocaleString() : "Recently"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
