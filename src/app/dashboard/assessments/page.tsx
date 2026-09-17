"use client";

import React, { useEffect } from "react";
import { useStudentAssessmentsStore } from "@/stores/student/useStudentAssessmentsStore";
import { AssessmentCardItem } from "@/components/dashboard/student/assessments/AssessmentCardItem";

export default function StudentAssessmentsPage() {
  const { cards, fetchAssessments } = useStudentAssessmentsStore();

  useEffect(() => {
    fetchAssessments();
  }, [fetchAssessments]);

  return (
    <div className="pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {cards.map((card) => (
          <AssessmentCardItem key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}
