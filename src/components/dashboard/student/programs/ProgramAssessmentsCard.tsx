"use client";


import { useStudentProgramsStore } from "@/stores/student/useStudentProgramsStore";

export function ProgramAssessmentsCard() {
  const { program } = useStudentProgramsStore();

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-4">
      <h2 className="text-base font-bold text-[#1B2117] dark:text-[#EAEFE6]">
        Upcoming assessments
      </h2>

      <div className="space-y-3">
        {program.upcomingAssessments.length === 0 ? (
          <p className="text-xs text-[#707768] dark:text-[#A2A99A] py-2">
            No upcoming assessments scheduled.
          </p>
        ) : (
          program.upcomingAssessments.map(({ id, dateBadge, title, details }) => (
            <div
              key={id}
              className="flex items-center gap-3.5 p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423]"
            >
              {/* Date Badge */}
              <div className="px-2.5 py-1.5 rounded-lg bg-[#F5EEDB] dark:bg-[#342C1B] text-[#93691D] dark:text-[#E5BE64] text-[11px] font-bold tracking-wider uppercase shrink-0 text-center">
                {dateBadge}
              </div>

              {/* Assessment Details */}
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7] truncate">
                  {title}
                </h3>
                <p className="text-xs text-[#707768] dark:text-[#A2A99A] mt-0.5 truncate">
                  {details}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
