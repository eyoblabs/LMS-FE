"use client";

import React, { useState, useEffect } from "react";
import { Users, TrendingUp, ClipboardList, BookOpen, Check } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherReportsStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";

interface TeacherReportsViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

interface ReportCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function TeacherReportsView({ onOpenModal }: TeacherReportsViewProps) {
  const { t } = useI18n();

  const reportsData: ReportCard[] = [
    {
      id: "rep-1",
      title: t("reports.attendanceTitle"),
      description: t("reports.attendanceDesc"),
      icon: <Users className="w-4 h-4 text-[#556B3A]" />,
    },
    {
      id: "rep-2",
      title: t("reports.studentProgressTitle"),
      description: t("reports.studentProgressDesc"),
      icon: <TrendingUp className="w-4 h-4 text-[#556B3A]" />,
    },
    {
      id: "rep-3",
      title: t("reports.assignmentTitle"),
      description: t("reports.assignmentDesc"),
      icon: <ClipboardList className="w-4 h-4 text-[#556B3A]" />,
    },
    {
      id: "rep-4",
      title: t("reports.coursePerformanceTitle"),
      description: t("reports.coursePerformanceDesc"),
      icon: <BookOpen className="w-4 h-4 text-[#556B3A]" />,
    },
  ];
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [generatedIds, setGeneratedIds] = useState<string[]>([]);
  const { fetchReports } = useTeacherReportsStore();

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handleGenerate = (id: string) => {
    setGeneratingId(id);
    setTimeout(() => {
      setGeneratingId(null);
      setGeneratedIds((prev) => [...prev, id]);
    }, 1200);
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER SECTION */}
      <section className="mb-2">
        <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
          {t("reports.title")}
        </h1>
        <p className="text-xs text-[#77796E] mt-1">
          {t("reports.subtitle")}
        </p>
      </section>

      {/* REPORT CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportsData.map((rep) => {
          const isDone = generatedIds.includes(rep.id);
          const isGenerating = generatingId === rep.id;

          return (
            <div
              key={rep.id}
              className="bg-white border border-[#E8E6DC] rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-[#D6DCBF] transition-all"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center shrink-0">
                  {rep.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm font-bricolage text-[#292907]">{rep.title}</h3>
                  <p className="text-xs text-[#77796E] mt-0.5">{rep.description}</p>
                </div>
              </div>
              <div className="flex justify-end pt-2 border-t border-[#F2F1EA]">
                <button
                  type="button"
                  disabled={isGenerating}
                  onClick={() => handleGenerate(rep.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    isDone
                      ? "bg-[#E0ECD7] text-[#477337]"
                      : "bg-[#30402C] text-white hover:bg-[#42563A]"
                  }`}
                >
                  {isGenerating ? (
                    <span>{t("reports.generating")}</span>
                  ) : isDone ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> {t("reports.downloadCsv")}
                    </>
                  ) : (
                    t("reports.generateReport")
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
