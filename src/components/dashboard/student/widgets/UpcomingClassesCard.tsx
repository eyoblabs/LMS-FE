"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";

export function UpcomingClassesCard() {
  const { data } = useStudentDashboardStore();

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-[#888F80] dark:text-[#9EA596]">
            Your schedule
          </span>
          <h2 className="text-lg font-bold text-[#1B2117] dark:text-[#EAEFE6] mt-0.5">
            Upcoming classes
          </h2>
        </div>
        <Link
          href="/dashboard/calendar"
          className="text-xs font-semibold text-[#485040] dark:text-[#C5CCBD] hover:text-[#1F251A] flex items-center gap-1 group"
        >
          <span>View calendar</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      <div className="space-y-3">
        {data.upcomingClasses.map((c) => {
          const isStartingSoon = c.status === "STARTING SOON";

          return (
            <div
              key={c.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] transition-all"
            >
              <div className="flex items-start gap-4">
                {/* Time Box */}
                <div className="flex flex-col shrink-0 min-w-[70px]">
                  <span className="text-xl font-extrabold text-[#1B2117] dark:text-[#ECF0E7] leading-none">
                    {c.time}
                  </span>
                  <span className="text-[10px] font-semibold text-[#808778] dark:text-[#9DA495] mt-1 uppercase">
                    {c.duration}
                  </span>
                </div>

                {/* Class Details */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                        isStartingSoon
                          ? "bg-[#FCF2DB] text-[#916215] dark:bg-[#382E17] dark:text-[#E9BD65]"
                          : "bg-[#ECEAE0] text-[#697060] dark:bg-[#2A3123] dark:text-[#A7AF9F]"
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7]">
                    {c.title}
                  </h3>
                  <p className="text-xs text-[#707768] dark:text-[#A2A99A]">
                    {c.instructor} · {c.location}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              {isStartingSoon ? (
                <Link
                  href={`/dashboard/live-classes/${c.id}`}
                  className="sm:self-center px-4 py-2 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 transition-colors shadow-xs"
                >
                  <span>Join class</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <Link
                  href={`/dashboard/live-classes/${c.id}`}
                  className="sm:self-center px-4 py-2 rounded-xl bg-white dark:bg-[#1E241B] border border-[#E5E3D8] dark:border-[#2F3628] text-[#1F251A] dark:text-[#ECF0E7] hover:bg-[#F4F2E9] text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 transition-colors shadow-2xs"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#707669]" />
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
