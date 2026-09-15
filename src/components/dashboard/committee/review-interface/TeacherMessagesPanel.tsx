"use client";

import { useState } from "react";
import { TEACHER_MESSAGES } from "../review-mock-data";

export function TeacherMessagesPanel() {
  const [draft, setDraft] = useState("");

  return (
    <aside className="flex h-full min-h-[420px] flex-col rounded-2xl border border-[#E8E6DC] bg-white shadow-[0_1px_2px_rgba(41,41,7,0.04)]">
      <div className="border-b border-[#E8E6DC] px-5 py-4">
        <h3 className="font-bricolage text-base font-bold text-[#292907]">Teacher Messages</h3>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
        {TEACHER_MESSAGES.map((message) => (
          <div key={message.id} className="rounded-xl bg-[#FAF9F3] px-3.5 py-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[12px] font-bold text-[#292907]">{message.author}</p>
              <p className="text-[11px] text-[#A6A89B]">{message.time}</p>
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#556B3A]">{message.body}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-[#E8E6DC] p-4">
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rows={3}
          placeholder="Reply to teacher..."
          className="w-full resize-none rounded-xl border border-[#E8E6DC] bg-[#FAF9F3] px-3 py-2.5 text-[13px] text-[#292907] outline-none ring-[#D9A441]/40 placeholder:text-[#A6A89B] focus:ring-2"
        />
        <button
          type="button"
          className="mt-3 flex h-10 w-full items-center justify-center rounded-xl bg-[#152A21] text-[13px] font-bold text-white transition hover:bg-[#1f3a2d]"
        >
          Send Message
        </button>
      </div>
    </aside>
  );
}
