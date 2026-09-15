"use client";

import { useState } from "react";
import { Bell, MessageSquare, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { NOTIFICATIONS } from "../moderation-mock-data";

const TABS = ["All", "System", "Teacher Messages"] as const;

export function NotificationsView() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");

  const items = NOTIFICATIONS.filter((item) => {
    if (tab === "All") return true;
    if (tab === "System") return item.kind === "system";
    return item.kind === "teacher";
  });

  const counts = {
    All: NOTIFICATIONS.length,
    System: NOTIFICATIONS.filter((item) => item.kind === "system").length,
    "Teacher Messages": NOTIFICATIONS.filter((item) => item.kind === "teacher").length,
  };

  return (
    <div className="flex flex-col gap-5 pb-10">
      <div className="flex flex-wrap gap-2 border-b border-[#E8E6DC] pb-1">
        {TABS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={cn(
              "border-b-2 px-3 py-2.5 text-[13px] font-semibold transition-colors",
              tab === item
                ? "border-[#D9A441] text-[#292907]"
                : "border-transparent text-[#A6A89B] hover:text-[#556B3A]",
            )}
          >
            {item} ({counts[item]})
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const Icon = item.kind === "teacher" ? MessageSquare : item.title.includes("urgent") ? ShieldAlert : Bell;
          return (
            <article
              key={item.id}
              className={cn(
                "flex gap-4 rounded-2xl border bg-white p-4 shadow-[0_1px_2px_rgba(41,41,7,0.04)] md:p-5",
                item.unread ? "border-[#D9A441]/50" : "border-[#E8E6DC]",
              )}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF9F3] text-[#D9A441]">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-[14px] font-bold text-[#292907]">{item.title}</h3>
                  <span className="text-[11px] font-medium text-[#A6A89B]">{item.time}</span>
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-[#556B3A]">{item.body}</p>
              </div>
              {item.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#D9A441]" />}
            </article>
          );
        })}
      </div>
    </div>
  );
}
