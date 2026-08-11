"use client";

import React from "react";
import { PieChart, Pie, Cell } from "recharts";
import { ChartContainer, ChartConfig } from "@/components/ui/chart";
import { teacherStudentProgress, TeacherView } from "@/data/data";

interface TeacherStudentProgressCardProps {
  onSelectView: (view: TeacherView) => void;
}

const progressChartConfig: ChartConfig = {
  onTrack: { label: "On track", color: "#708C50" },
  needSupport: { label: "Need support", color: "#D9A441" },
  atRisk: { label: "At risk", color: "#BF6A50" },
};

const donutData = [
  { name: "On track", value: teacherStudentProgress.onTrack, fill: "#708C50" },
  { name: "Need support", value: teacherStudentProgress.needSupport, fill: "#D9A441" },
  { name: "At risk", value: teacherStudentProgress.atRisk, fill: "#BF6A50" },
];

export function TeacherStudentProgressCard({ onSelectView }: TeacherStudentProgressCardProps) {
  return (
    <div className="card progress-spotlight bg-white border border-[#E8E6DC] rounded-xl p-5">
      <div className="panel-heading flex justify-between items-center mb-4">
        <h3 className="text-base font-bold font-bricolage text-[#292907]">Student progress</h3>
        <button
          type="button"
          className="text-xs font-bold text-[#52683B] hover:underline cursor-pointer"
          onClick={() => onSelectView("students")}
        >
          All learners →
        </button>
      </div>

      <div className="progress-overview flex items-center justify-center gap-6 py-2">
        {/* SHADCN RECHARTS DONUT PROGRESS CHART */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          <ChartContainer config={progressChartConfig} className="w-28 h-28 aspect-square">
            <PieChart width={112} height={112}>
              <Pie
                data={donutData}
                cx="50%"
                cy="50%"
                innerRadius={36}
                outerRadius={48}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {donutData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>

          {/* CENTER TEXT */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
            <b className="font-bricolage text-xl font-bold text-[#292907] leading-none">
              {teacherStudentProgress.percentage}%
            </b>
            <span className="text-[9px] text-[#737669] block mt-0.5 font-semibold">on track</span>
          </div>
        </div>

        {/* LEGEND */}
        <div className="space-y-2 text-xs text-[#737669]">
          <p className="flex items-center gap-2">
            <span className="dot on w-2.5 h-2.5 rounded-full bg-[#708C50] inline-block shrink-0" />
            <span>On track</span>
            <b className="text-[#292907] font-bold ml-auto pl-2">{teacherStudentProgress.onTrack}</b>
          </p>
          <p className="flex items-center gap-2">
            <span className="dot watch w-2.5 h-2.5 rounded-full bg-[#D9A441] inline-block shrink-0" />
            <span>Need support</span>
            <b className="text-[#292907] font-bold ml-auto pl-2">{teacherStudentProgress.needSupport}</b>
          </p>
          <p className="flex items-center gap-2">
            <span className="dot risk w-2.5 h-2.5 rounded-full bg-[#BF6A50] inline-block shrink-0" />
            <span>At risk</span>
            <b className="text-[#292907] font-bold ml-auto pl-2">{teacherStudentProgress.atRisk}</b>
          </p>
        </div>
      </div>

      <button
        type="button"
        className="student-attention w-full mt-4 bg-[#FBFAF5] border border-[#D8D8CC] text-[#40572D] text-xs font-bold py-2.5 px-3 rounded-lg flex items-center justify-between hover:bg-[#F5F3EB] transition-colors cursor-pointer"
        onClick={() => onSelectView("students")}
      >
        <span>Review learners requiring attention</span>
        <b>→</b>
      </button>
    </div>
  );
}
