"use client";

import React from "react";
import { FileText, Download } from "lucide-react";

export function LessonObjectivesAndResources() {
  const objectives = [
    "Recognize the three-letter root structure",
    "Identify basic noun forms",
    "Apply new terms in reading practice",
  ];

  const resources = [
    { title: "Grammar reference sheet", size: "PDF · 1.2 MB" },
    { title: "Lesson transcript", size: "PDF · 450 KB" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      {/* Left: Learning Objectives */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-3 min-h-[160px]">
        <h2 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
          Learning objectives
        </h2>

        <ul className="space-y-2 text-xs text-[#6E7566] dark:text-[#A3AA9A] list-disc list-inside leading-relaxed">
          {objectives.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      {/* Right: Resources */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-3 min-h-[160px]">
        <h2 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
          Resources
        </h2>

        <div className="space-y-2">
          {resources.map((res, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] hover:border-[#D8D4C5] transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#EFECE2] dark:bg-[#283121] text-[#636C5C] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#1B2117] dark:text-[#ECF0E7] block">
                    {res.title}
                  </span>
                  <span className="text-[10px] text-[#7E8575] dark:text-[#9DA494] block">
                    {res.size}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="p-1.5 rounded-lg text-[#707669] hover:text-[#1B2117] hover:bg-[#EFECE0] transition-colors"
                title="Download resource"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
