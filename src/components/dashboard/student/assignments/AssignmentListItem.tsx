"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/i18n";
import { AssignmentListItemData } from "@/stores/student/useStudentAssignmentsStore";

interface AssignmentListItemProps {
  item: AssignmentListItemData;
}

export function AssignmentListItem({ item }: AssignmentListItemProps) {
  const { t } = useI18n();

  // The store ships pre-composed English status labels, so map the known shapes to keys.
  const statusLabel = (label: string): string => {
    if (label === "Due tomorrow · In progress") {
      return t("studentAssignments.statusDueTomorrowInProgress");
    }
    if (label === "Submitted · Awaiting grade") {
      return t("studentAssignments.statusSubmittedAwaitingGrade");
    }
    if (label === "Overdue") {
      return t("studentDashboard.assignmentStatusOverdue");
    }
    const graded = /^Graded\s+·\s+(\d+)\s*\/\s*(\d+)$/.exec(label);
    if (graded) {
      return t("studentAssignments.statusGraded", { score: graded[1], total: graded[2] });
    }
    // TODO(i18n): unrecognized store statusLabel — no matching studentAssignments key
    return label;
  };

  return (
    <Link
      href={`/dashboard/assignments/${item.id}${item.courseId ? `?courseId=${encodeURIComponent(item.courseId)}` : ""}`}
      className="group flex items-center justify-between p-4 sm:p-5 hover:bg-[#F9FBF6] dark:hover:bg-[#1F271B] transition-colors"
    >
      <div className="flex items-center gap-4 min-w-0">
        <div className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-md bg-[#EEF2E8] dark:bg-[#232B1E] flex items-center justify-center text-xs font-bold text-[#30402C] dark:text-[#A4C294]">
          {item.orderNumber}
        </div>
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-medium text-[#1E231B] dark:text-[#ECEFE6] group-hover:text-[#263622] dark:group-hover:text-[#CBE3B7] transition-colors truncate">
            {item.title}
          </h3>
          <p className="text-xs text-[#7A8272] dark:text-[#8D9685] mt-0.5">
            {statusLabel(item.statusLabel)}
          </p>
        </div>
      </div>

      <div className="shrink-0 pl-3">
        <ArrowRight className="w-4 h-4 text-[#9EA695] group-hover:text-[#263622] dark:group-hover:text-[#E8ECE2] group-hover:translate-x-0.5 transition-all" />
      </div>
    </Link>
  );
}
