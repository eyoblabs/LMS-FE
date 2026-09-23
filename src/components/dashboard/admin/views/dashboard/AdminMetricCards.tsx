"use client";

import React from "react";
import { TrendingUp, Users, BookOpen, Clock, RefreshCw } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  subtext: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
}

const METRICS: MetricCardProps[] = [
  {
    label: "Platform revenue",
    value: "ETB 2.48M",
    subtext: "↗ 12.8% vs last month",
    icon: RefreshCw,
    iconBg: "bg-[#F5EEDB] text-[#9E731C]",
  },
  {
    label: "Active users",
    value: "18,642",
    subtext: "↗ 8.2% vs last month",
    icon: Users,
    iconBg: "bg-[#F1ECE1] text-[#7A6436]",
  },
  {
    label: "Courses live",
    value: "284",
    subtext: "↗ 16 new vs last month",
    icon: BookOpen,
    iconBg: "bg-[#F3EFE7] text-[#8C7646]",
  },
  {
    label: "Pending approvals",
    value: "37",
    subtext: "↗ 9 due today vs last month",
    icon: Clock,
    iconBg: "bg-[#F6EFE3] text-[#A67E28]",
  },
];

export function AdminMetricCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {METRICS.map((m) => {
        const Icon = m.icon;
        return (
          <div
            key={m.label}
            className="bg-white rounded-2xl p-5 border border-[#EBE8DC] shadow-xs flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-[#7A8272] font-manrope">
                {m.label}
              </span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${m.iconBg}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div>
              <p className="text-2xl font-bold font-bricolage text-[#1E281C] tracking-tight mb-1">
                {m.value}
              </p>
              <p className="text-[11px] font-manrope text-[#3E6B39] font-medium">
                {m.subtext}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
