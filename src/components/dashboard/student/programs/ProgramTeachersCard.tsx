"use client";

import React from "react";
import Link from "next/link";
import { useStudentProgramsStore } from "@/stores/student/useStudentProgramsStore";

export function ProgramTeachersCard() {
  const { program } = useStudentProgramsStore();

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-4">
      <h2 className="text-base font-bold text-[#1B2117] dark:text-[#EAEFE6]">
        Your teachers
      </h2>

      <div className="space-y-3">
        {program.teachers.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between gap-4 p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423]"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              {/* Teacher Avatar */}
              <div className="w-9 h-9 rounded-full bg-[#20291C] text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-2xs">
                {t.initials}
              </div>

              {/* Teacher Info */}
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7] truncate">
                  {t.name}
                </h3>
                <p className="text-xs text-[#707768] dark:text-[#A2A99A] mt-0.5 truncate">
                  {t.course} · {t.officeHours}
                </p>
              </div>
            </div>

            {/* Message Action */}
            <Link
              href="/dashboard/discussions"
              className="px-4 py-1.5 rounded-xl bg-white dark:bg-[#1E241B] border border-[#E5E3D8] dark:border-[#2F3628] text-xs font-semibold text-[#1F251A] dark:text-[#ECF0E7] hover:bg-[#F4F2E9] dark:hover:bg-[#262F22] shrink-0 transition-colors shadow-2xs"
            >
              Message
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
