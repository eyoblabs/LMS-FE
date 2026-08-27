"use client";

import React, { useEffect, useMemo } from "react";
import { PieChart, Pie, Cell } from "recharts";
import { ChartContainer, ChartConfig } from "@/components/ui/chart";
import { useTeacherStudentsStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { TeacherView } from "@/data/data";

interface TeacherStudentProgressCardProps {
  onSelectView: (view: TeacherView) => void;
}

export function TeacherStudentProgressCard({ onSelectView }: TeacherStudentProgressCardProps) {
  const { students, isLoading, fetchStudents } = useTeacherStudentsStore();
  const { t } = useI18n();

  const progressChartConfig: ChartConfig = {
    onTrack: { label: t("dash.onTrack"), color: "#708C50" },
    needSupport: { label: t("dash.needSupport"), color: "#D9A441" },
    atRisk: { label: t("dash.atRisk"), color: "#BF6A50" },
  };

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // Real distribution bucketed by each student's actual course progress.
  const buckets = useMemo(() => {
    const onTrack = students.filter((s) => s.progress >= 75).length;
    const needSupport = students.filter((s) => s.progress >= 40 && s.progress < 75).length;
    return { onTrack, needSupport, atRisk: students.length - onTrack - needSupport };
  }, [students]);

  const total = students.length;
  const percentage = total > 0 ? Math.round((buckets.onTrack / total) * 100) : 0;

  const donutData = [
    { name: t("dash.onTrack"), value: buckets.onTrack, fill: "#708C50" },
    { name: t("dash.needSupport"), value: buckets.needSupport, fill: "#D9A441" },
    { name: t("dash.atRisk"), value: buckets.atRisk, fill: "#BF6A50" },
  ];

  return (
    <div className="card progress-spotlight bg-white border border-[#E8E6DC] rounded-xl p-5">
      <div className="panel-heading flex justify-between items-center mb-4">
        <h3 className="text-base font-bold font-bricolage text-[#292907]">{t("dash.studentProgress")}</h3>
        <button
          type="button"
          className="text-xs font-bold text-[#52683B] hover:underline cursor-pointer"
          onClick={() => onSelectView("students")}
        >
          {t("dash.allLearners")} →
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-10">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent" />
        </div>
      ) : total === 0 ? (
        <div className="py-8 text-center">
          <p className="text-xs font-semibold text-[#292907]">{t("dash.noLearnersTitle")}</p>
          <p className="text-xs text-[#77796E] mt-1">{t("dash.noLearnersBody")}</p>
        </div>
      ) : (
        <>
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
                  {percentage}%
                </b>
                <span className="text-[9px] text-[#737669] block mt-0.5 font-semibold">{t("dash.onTrackLabel")}</span>
              </div>
            </div>

            {/* LEGEND */}
            <div className="space-y-2 text-xs text-[#737669]">
              <p className="flex items-center gap-2">
                <span className="dot on w-2.5 h-2.5 rounded-full bg-[#708C50] inline-block shrink-0" />
                <span>{t("dash.onTrack")}</span>
                <b className="text-[#292907] font-bold ml-auto pl-2">{buckets.onTrack}</b>
              </p>
              <p className="flex items-center gap-2">
                <span className="dot watch w-2.5 h-2.5 rounded-full bg-[#D9A441] inline-block shrink-0" />
                <span>{t("dash.needSupport")}</span>
                <b className="text-[#292907] font-bold ml-auto pl-2">{buckets.needSupport}</b>
              </p>
              <p className="flex items-center gap-2">
                <span className="dot risk w-2.5 h-2.5 rounded-full bg-[#BF6A50] inline-block shrink-0" />
                <span>{t("dash.atRisk")}</span>
                <b className="text-[#292907] font-bold ml-auto pl-2">{buckets.atRisk}</b>
              </p>
            </div>
          </div>
        </>
      )}

      <button
        type="button"
        className="student-attention w-full mt-4 bg-[#FBFAF5] border border-[#D8D8CC] text-[#40572D] text-xs font-bold py-2.5 px-3 rounded-lg flex items-center justify-between hover:bg-[#F5F3EB] transition-colors cursor-pointer"
        onClick={() => onSelectView("students")}
      >
        <span>{t("dash.attentionCta")}</span>
        <b>→</b>
      </button>
    </div>
  );
}
