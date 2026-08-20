"use client";

import React from "react";
import { BookOpen, Users } from "lucide-react";

interface Step1MethodProps {
  value: "self-service" | "assisted";
  onChange: (val: "self-service" | "assisted") => void;
}

export function Step1Method({ value, onChange }: Step1MethodProps) {
  return (
    <div className="space-y-4">
      <p className="text-xs text-[#77796E] font-medium leading-relaxed">
        Choose how you&apos;d like to publish this course. Both routes go through the same quality standards.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Card 1: Self-Service */}
        <div
          onClick={() => onChange("self-service")}
          className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
            value === "self-service"
              ? "border-[#7C976A] bg-[#EFF4EA] shadow-xs"
              : "border-[#E8E6DC] bg-white hover:border-[#C9D1B9]"
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] text-[#D9A441] border border-[#F5E4B3] flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm font-bricolage text-[#292907]">
              Self-Service Publishing
            </h3>
            <p className="text-xs text-[#77796E] font-medium leading-relaxed mt-1.5">
              Build the entire course yourself using the Course Builder — modules, lessons, assignments, and quizzes. Submit for Gemgami review when ready.
            </p>
          </div>
        </div>

        {/* Card 2: Assisted */}
        <div
          onClick={() => onChange("assisted")}
          className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
            value === "assisted"
              ? "border-[#7C976A] bg-[#EFF4EA] shadow-xs"
              : "border-[#E8E6DC] bg-white hover:border-[#C9D1B9]"
          }`}
        >
          <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] text-[#D9A441] border border-[#F5E4B3] flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm font-bricolage text-[#292907]">
              Assisted Publishing
            </h3>
            <p className="text-xs text-[#77796E] font-medium leading-relaxed mt-1.5">
              Upload your raw materials (manuscripts, recordings, notes) and Gemgami staff will structure and format the course together with you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
