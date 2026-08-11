"use client";

import React, { useState } from "react";
import { Users, TrendingUp, ClipboardList, BookOpen, Check } from "lucide-react";
import { TeacherModal } from "@/data/data";

interface TeacherReportsViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

interface ReportCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const reportsData: ReportCard[] = [
  {
    id: "rep-1",
    title: "Attendance Report",
    description: "Per-session attendance across all live classes",
    icon: <Users className="w-4 h-4 text-[#556B3A]" />,
  },
  {
    id: "rep-2",
    title: "Student Progress Report",
    description: "Module and lesson completion by student",
    icon: <TrendingUp className="w-4 h-4 text-[#556B3A]" />,
  },
  {
    id: "rep-3",
    title: "Assignment Report",
    description: "Submission and grading status across assignments",
    icon: <ClipboardList className="w-4 h-4 text-[#556B3A]" />,
  },
  {
    id: "rep-4",
    title: "Course Performance Report",
    description: "Engagement, completion, and drop-off by course",
    icon: <BookOpen className="w-4 h-4 text-[#556B3A]" />,
  },
];

export function TeacherReportsView({ onOpenModal }: TeacherReportsViewProps) {
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [generatedIds, setGeneratedIds] = useState<string[]>([]);

  const handleGenerate = (id: string) => {
    setGeneratingId(id);
    setTimeout(() => {
      setGeneratingId(null);
      setGeneratedIds((prev) => [...prev, id]);
    }, 1200);
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER SECTION MATCHING FIGMA SCREENSHOT 5 */}
      <section className="mb-2">
        <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
          Reports
        </h1>
        <p className="text-xs text-[#77796E] mt-1">
          Generate and export detailed reports for attendance, progress, assignments, and course performance.
        </p>
      </section>

      {/* 4 CARDS GRID (1 ROW ON DESKTOP) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportsData.map((rep) => {
          const isGenerating = generatingId === rep.id;
          const isGenerated = generatedIds.includes(rep.id);

          return (
            <div
              key={rep.id}
              className="bg-white border border-[#E8E6DC] rounded-xl p-5 flex flex-col justify-between space-y-6 hover:border-[#D6DCBF] transition-all"
            >
              <div className="space-y-3">
                <div className="w-8 h-8 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center">
                  {rep.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm font-bricolage text-[#292907] leading-snug">
                    {rep.title}
                  </h3>
                  <p className="text-xs text-[#77796E] mt-1 leading-relaxed">
                    {rep.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={isGenerating}
                className={`w-full py-2.5 px-4 border rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  isGenerated
                    ? "bg-[#E0ECD7] border-[#B8D3A5] text-[#477337]"
                    : "bg-[#FBFAF5] border-[#D8D8CC] text-[#38452E] hover:bg-white hover:border-[#30402C]"
                }`}
                onClick={() => handleGenerate(rep.id)}
              >
                {isGenerating ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-[#30402C] border-t-transparent rounded-full animate-spin" />
                    Generating...
                  </>
                ) : isGenerated ? (
                  <>
                    <Check className="w-4 h-4" />
                    Report Ready (Download)
                  </>
                ) : (
                  "Generate"
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
