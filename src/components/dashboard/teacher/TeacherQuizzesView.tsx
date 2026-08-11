"use client";

import React from "react";
import { Plus } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { ChartContainer, ChartConfig } from "@/components/ui/chart";

const chartConfig: ChartConfig = {
  score: {
    label: "Score (%)",
    color: "#D9A441",
  },
};

const weeklyQuizData = [
  { day: "M", score: 75 },
  { day: "T", score: 60 },
  { day: "W", score: 45 },
  { day: "T", score: 75 },
  { day: "F", score: 55 },
  { day: "S", score: 48 },
  { day: "S", score: 68 },
];

interface TeacherQuizzesViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

interface QuizCard {
  id: string;
  title: string;
  subtitle: string;
  status: "Published" | "Draft";
  attemptsText: string;
}

const quizzesData: QuizCard[] = [
  {
    id: "q-1",
    title: "Ge’ez Alphabet Review",
    subtitle: "Ge’ez Language L1 · 12 questions",
    status: "Published",
    attemptsText: "217 attempts",
  },
  {
    id: "q-2",
    title: "Qene Meter Quiz",
    subtitle: "Qene Composition · 8 questions",
    status: "Draft",
    attemptsText: "Not scheduled",
  },
  {
    id: "q-3",
    title: "Oral Examination — Round 2",
    subtitle: "Qene Composition · Oral",
    status: "Published",
    attemptsText: "18 pending review",
  },
];

const barHeights = [75, 60, 45, 75, 55, 48, 68];
const days = ["M", "T", "W", "T", "F", "S", "S"];

export function TeacherQuizzesView({ onOpenModal }: TeacherQuizzesViewProps) {
  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER SECTION MATCHING FIGMA SCREENSHOT 3 */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            Quizzes
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            Build and manage quizzes and oral examinations across your courses.
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
          onClick={() => onOpenModal?.("create")}
        >
          <Plus className="w-4 h-4" />
          New Quiz
        </button>
      </section>

      {/* 3 QUIZ CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quizzesData.map((q) => (
          <div
            key={q.id}
            className="bg-white border border-[#E8E6DC] rounded-xl p-5 space-y-3 hover:border-[#D6DCBF] transition-all"
          >
            <div>
              <h3 className="font-bold text-sm font-bricolage text-[#292907]">{q.title}</h3>
              <p className="text-xs text-[#77796E] mt-0.5">{q.subtitle}</p>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span
                className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                  q.status === "Published"
                    ? "bg-[#E0ECD7] text-[#477337]"
                    : "bg-[#EBEAE4] text-[#6C6C64]"
                }`}
              >
                • {q.status}
              </span>
              <span className="text-xs text-[#77796E]">{q.attemptsText}</span>
            </div>
          </div>
        ))}
      </div>

      {/* QUIZ RESULTS OVERVIEW PANEL MATCHING FIGMA SCREENSHOT 3 */}
      <div className="bg-white border border-[#E8E6DC] rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-bold font-bricolage text-[#292907]">Quiz Results Overview</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* BAR CHART LEFT USING SHADCN CHART */}
          <div className="lg:col-span-2 h-48 w-full">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <BarChart data={weeklyQuizData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={11} stroke="#77796E" />
                <YAxis hide domain={[0, 100]} />
                <Tooltip cursor={{ fill: "#F5F6EE" }} />
                <Bar dataKey="score" fill="#D9A441" radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ChartContainer>
          </div>

          {/* STATS RIGHT */}
          <div className="space-y-4 lg:pl-6 lg:border-l lg:border-[#EFEEE7]">
            <div className="flex justify-between items-center py-2 border-b border-[#EFEEE7]">
              <span className="text-xs text-[#77796E]">Average score</span>
              <b className="text-sm font-bold text-[#292907]">78%</b>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-[#EFEEE7]">
              <span className="text-xs text-[#77796E]">Pass rate</span>
              <b className="text-sm font-bold text-[#292907]">91%</b>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-xs text-[#77796E]">Avg. completion time</span>
              <b className="text-sm font-bold text-[#292907]">14 min</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
