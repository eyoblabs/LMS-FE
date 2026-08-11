"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { TeacherModal } from "@/data/data";

interface TeacherLiveClassesViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

interface LiveClassCard {
  id: string;
  title: string;
  timeText: string;
  badgeText: string;
  badgeType: "startsIn" | "scheduled" | "pending" | "completed";
  category: "Upcoming" | "Pending Approval" | "Completed" | "Cancelled";
  actions: {
    label: string;
    variant: "primary" | "outline" | "text";
    onClick?: () => void;
  }[];
}

const initialClasses: LiveClassCard[] = [
  {
    id: "lc-1",
    title: "ቅኔ ቤት — Module 4, Guided Composition",
    timeText: "Today, 10:00 – 11:30 AM · 42 enrolled",
    badgeText: "• Starts in 2h",
    badgeType: "startsIn",
    category: "Upcoming",
    actions: [
      { label: "Start Session", variant: "primary" },
      { label: "Reschedule", variant: "outline" },
      { label: "More", variant: "text" },
    ],
  },
  {
    id: "lc-2",
    title: "Ge’ez Language L1 — Conversation Practice",
    timeText: "Today, 2:00 – 3:00 PM · 128 enrolled",
    badgeText: "Scheduled",
    badgeType: "scheduled",
    category: "Upcoming",
    actions: [
      { label: "Details", variant: "outline" },
      { label: "Reschedule", variant: "outline" },
    ],
  },
  {
    id: "lc-3",
    title: "Qene Bet — Module 5, Peer Recitation",
    timeText: "Aug 2, 9:00 – 10:00 AM · Awaiting Gemgami approval",
    badgeText: "Pending approval",
    badgeType: "pending",
    category: "Pending Approval",
    actions: [{ label: "Edit request", variant: "outline" }],
  },
  {
    id: "lc-4",
    title: "Qene Bet — Module 3, Composition Basics",
    timeText: "Jul 28, 10:00 – 11:30 AM · 39/42 attended",
    badgeText: "Completed",
    badgeType: "completed",
    category: "Completed",
    actions: [
      { label: "View recording", variant: "outline" },
      { label: "Attendance report", variant: "outline" },
    ],
  },
];

export function TeacherLiveClassesView({ onOpenModal }: TeacherLiveClassesViewProps) {
  const [activeTab, setActiveTab] = useState<
    "Upcoming" | "Pending Approval" | "Completed" | "Cancelled"
  >("Upcoming");

  const badgeStyles: Record<LiveClassCard["badgeType"], string> = {
    startsIn: "bg-[#E0ECD7] text-[#477337]",
    scheduled: "bg-[#EBEAE4] text-[#6C6C64]",
    pending: "bg-[#F6E9C6] text-[#916818]",
    completed: "bg-[#E0ECD7] text-[#477337]",
  };

  // Tab filtering
  const filteredClasses = initialClasses.filter((c) => {
    if (activeTab === "Upcoming") return c.category === "Upcoming";
    if (activeTab === "Pending Approval") return c.category === "Pending Approval";
    if (activeTab === "Completed") return c.category === "Completed";
    if (activeTab === "Cancelled") return c.category === "Cancelled";
    return true;
  });

  // Display grid items (show all 4 or filtered)
  const displayItems = activeTab === "Upcoming" ? initialClasses : filteredClasses;

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER SECTION MATCHING FIGMA SCREENSHOT 1 */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            Live Classes
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            Schedule, manage, and review your virtual classroom sessions.
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
          onClick={() => onOpenModal?.("success")}
        >
          <Plus className="w-4 h-4" />
          Schedule Live Class
        </button>
      </section>

      {/* NAVIGATION TABS */}
      <div className="border-b border-[#E8E6DC] flex gap-6 text-xs font-semibold">
        {(["Upcoming", "Pending Approval", "Completed", "Cancelled"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            className={`pb-3 transition-colors cursor-pointer ${
              activeTab === tab
                ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                : "text-[#77796E] hover:text-[#292907]"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* CARDS GRID (2x2) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayItems.length > 0 ? (
          displayItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E8E6DC] rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-[#D6DCBF] transition-all"
            >
              <div>
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3 className="font-bold text-sm font-bricolage text-[#292907] leading-snug">
                    {item.title}
                  </h3>
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0 ${
                      badgeStyles[item.badgeType]
                    }`}
                  >
                    {item.badgeText}
                  </span>
                </div>
                <p className="text-xs text-[#77796E]">{item.timeText}</p>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex items-center gap-2 pt-1">
                {item.actions.map((act, idx) => {
                  const handleClick = () => {
                    if (act.label === "Reschedule") {
                      onOpenModal?.("reschedule");
                    } else if (act.onClick) {
                      act.onClick();
                    }
                  };

                  if (act.variant === "primary") {
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={handleClick}
                        className="px-4 py-2 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
                      >
                        {act.label}
                      </button>
                    );
                  }
                  if (act.variant === "outline") {
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={handleClick}
                        className="px-4 py-2 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        {act.label}
                      </button>
                    );
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={handleClick}
                      className="px-2 py-2 text-xs font-bold text-[#77796E] hover:text-[#292907] transition-colors cursor-pointer"
                    >
                      {act.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-xs text-[#77796E] bg-white border border-[#E8E6DC] rounded-xl">
            No {activeTab.toLowerCase()} sessions found.
          </div>
        )}
      </div>
    </div>
  );
}
