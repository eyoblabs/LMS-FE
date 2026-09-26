"use client";

import React from "react";
import { useI18n } from "@/i18n";
import { AssignmentListItemData } from "@/stores/student/useStudentAssignmentsStore";
import { AssignmentListItem } from "./AssignmentListItem";

interface AssignmentsListProps {
  assignments: AssignmentListItemData[];
}

export function AssignmentsList({ assignments }: AssignmentsListProps) {
  const { t } = useI18n();

  if (!assignments || assignments.length === 0) {
    return (
      <div className="p-8 text-center text-sm text-[#7A8272] dark:text-[#8D9685] bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl">
        {t("studentAssignments.empty")}
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl divide-y divide-[#E8E6DC] dark:divide-[#2D3528] overflow-hidden shadow-xs">
      {assignments.map((item) => (
        <AssignmentListItem key={item.id} item={item} />
      ))}
    </div>
  );
}
