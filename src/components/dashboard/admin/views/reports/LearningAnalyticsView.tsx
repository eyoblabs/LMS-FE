"use client";

import React from "react";
import { BookOpen, TrendingUp, CheckCircle, BarChart2 } from "lucide-react";

export function LearningAnalyticsView() {
  const courseStats = [
    { title: "Introduction to Python", enrolled: 8, avgProgress: 72, dropOffRate: 8, completions: 3 },
    { title: "Foundations of Qene Composition", enrolled: 3, avgProgress: 88, dropOffRate: 4, completions: 2 },
    { title: "Test Virtual Gubae Course", enrolled: 2, avgProgress: 65, dropOffRate: 12, completions: 1 },
    { title: "Zema Bet — Liturgical Chants & Digua", enrolled: 4, avgProgress: 82, dropOffRate: 5, completions: 2 },
  ];

  return (
    <div className="bg-white dark:bg-[#1E2419] rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] overflow-hidden shadow-sm">
      <div className="p-4 border-b border-[#E8E6DC] dark:border-[#2A2F22] flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD]">Curriculum Completion & Drop-Off Telemetry</h3>
          <p className="text-xs text-[#7E8272]">Track student retention across syllabus milestones and identifying drop-off bottlenecks.</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#30402C]/10 text-[#30402C] dark:text-[#A3B88C]">
          Cohort Drop-Off Analysis
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/80 dark:bg-[#171D12]/80 text-[11px] font-bold text-[#7E8272] dark:text-[#A6A89B] uppercase">
              <th className="py-3 px-4">Course Title</th>
              <th className="py-3 px-4">Enrolled Students</th>
              <th className="py-3 px-4">Average Progress</th>
              <th className="py-3 px-4">Drop-Off Rate</th>
              <th className="py-3 px-4">Graduated Students</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E6DC]/60 dark:divide-[#2A2F22]/60">
            {courseStats.map((c, idx) => (
              <tr key={idx} className="hover:bg-[#F8F7F0]/50 dark:hover:bg-[#141B12]/50">
                <td className="py-3 px-4 font-semibold text-[#292907] dark:text-[#ECE9DD]">{c.title}</td>
                <td className="py-3 px-4 text-[#7E8272]">{c.enrolled} Students</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-[#E8E6DC] dark:bg-[#2A2F22] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#D9A441] h-full rounded-full" style={{ width: `${c.avgProgress}%` }} />
                    </div>
                    <span className="font-bold text-[#292907] dark:text-[#ECE9DD]">{c.avgProgress}%</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-emerald-600 font-semibold">{c.dropOffRate}% (Healthy)</span>
                </td>
                <td className="py-3 px-4 font-bold text-[#30402C] dark:text-[#A3B88C]">
                  {c.completions} Certificates Issued
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
