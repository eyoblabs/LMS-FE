"use client";

import React from "react";
import { Users, TrendingUp, ClipboardList, Video } from "lucide-react";
import { teacherKpis } from "@/data/data";

export function TeacherKpiGrid() {
  const iconMap = [
    <Users key="users" className="w-4 h-4" />,
    <TrendingUp key="trend" className="w-4 h-4" />,
    <ClipboardList key="clip" className="w-4 h-4" />,
    <Video key="video" className="w-4 h-4" />,
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {teacherKpis.map((kpi, idx) => (
        <div
          key={idx}
          className="card kpi bg-white border border-[#E8E6DC] rounded-xl p-4 flex flex-col justify-between hover:shadow-sm transition-shadow"
        >
          <div className="flex justify-between items-start">
            <span className="label text-xs font-medium text-[#737669]">{kpi.label}</span>
            <div
              className={`icon w-8 h-8 rounded-lg flex items-center justify-center ${
                kpi.variant === "gold"
                  ? "bg-[#F7E7C1] text-[#B78329]"
                  : kpi.variant === "amber"
                  ? "bg-[#FAEDCD] text-[#B67513]"
                  : "bg-[#E5EADB] text-[#405D33]"
              }`}
            >
              {iconMap[idx]}
            </div>
          </div>
          <div className="val text-3xl font-bold font-bricolage text-[#292907] my-2">
            {kpi.value}
          </div>
          <div
            className={`trend text-xs font-medium ${
              kpi.variant === "amber" ? "text-[#B67513]" : "text-[#4A813D]"
            }`}
          >
            {kpi.variant === "amber" ? "🕒 " : "↗ "}
            {kpi.delta}
          </div>
        </div>
      ))}
    </section>
  );
}
