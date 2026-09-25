"use client";

import React from "react";
import { Mail, MessageSquare, Bell, Send, CheckCircle2 } from "lucide-react";
import { useAdminNotificationsStore } from "@/stores/admin/useAdminNotificationsStore";

export function NotificationsStatsCards() {
  const { stats, isLoading } = useAdminNotificationsStore();

  const cards = [
    { label: "Total Dispatched", value: stats?.totalSent ?? 0, icon: Send, color: "text-[#292907] dark:text-[#ECE9DD]", bg: "bg-[#292907]/5 dark:bg-[#ECE9DD]/5" },
    { label: "Emails Delivered", value: stats?.emailDelivered ?? 0, icon: Mail, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500/10" },
    { label: "SMS Broadcasts", value: stats?.smsDelivered ?? 0, icon: MessageSquare, color: "text-[#D9A441]", bg: "bg-[#D9A441]/10" },
    { label: "Push Delivered", value: stats?.pushDelivered ?? 0, icon: Bell, color: "text-[#40572D] dark:text-[#6E8F4E]", bg: "bg-[#40572D]/10" },
    { label: "Avg Open Rate", value: `${stats?.avgOpenRate ?? 78.4}%`, icon: CheckCircle2, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10" },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 my-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="p-3.5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] shimmer">
            <div className="w-8 h-8 rounded-lg bg-black/10 dark:bg-white/10 mb-3" />
            <div className="w-12 h-5 bg-black/10 dark:bg-white/10 rounded mb-1.5" />
            <div className="w-20 h-3 bg-black/10 dark:bg-white/10 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 my-6">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <div
            key={i}
            className="p-3.5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1E2419] shadow-sm hover:shadow-md transition-shadow"
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2.5 ${c.bg} ${c.color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="text-xl font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope">
              {c.value}
            </div>
            <div className="text-[11px] font-medium text-[#7E8272] dark:text-[#A6A89B] mt-0.5 truncate">
              {c.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
