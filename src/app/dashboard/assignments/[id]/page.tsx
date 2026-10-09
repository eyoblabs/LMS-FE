"use client";

import React, { useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useStudentAssignmentsStore } from "@/stores/student/useStudentAssignmentsStore";
import { AssignmentDetailHeader } from "@/components/dashboard/student/assignment-detail/AssignmentDetailHeader";
import { AssignmentInstructionsCard } from "@/components/dashboard/student/assignment-detail/AssignmentInstructionsCard";
import { AssignmentUploadDropzone } from "@/components/dashboard/student/assignment-detail/AssignmentUploadDropzone";
import { AssignmentSubmitActions } from "@/components/dashboard/student/assignment-detail/AssignmentSubmitActions";
import { AssignmentRubricCard } from "@/components/dashboard/student/assignment-detail/AssignmentRubricCard";
import { AssignmentDetailSkeleton } from "@/components/dashboard/student/assignment-detail/AssignmentDetailSkeleton";
import { AssignmentLoadError } from "@/components/dashboard/student/assignments/AssignmentLoadError";
import { useI18n } from "@/i18n";

export default function AssignmentDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const { t } = useI18n();
  const assignmentId = (params?.id as string) || "";
  const courseId = searchParams.get("courseId") || undefined;

  const {
    currentAssignment,
    uploadedFile,
    isLoading,
    isSubmitting,
    isSavedDraft,
    fetchAssignmentDetail,
    setUploadedFile,
    saveDraft,
    submitCurrentAssignment,
  } = useStudentAssignmentsStore();

  useEffect(() => {
    if (assignmentId) fetchAssignmentDetail(assignmentId, courseId);
  }, [assignmentId, courseId, fetchAssignmentDetail]);

  if (isLoading) return <AssignmentDetailSkeleton />;
  if (!currentAssignment) {
    return <AssignmentLoadError onRetry={() => fetchAssignmentDetail(assignmentId, courseId)} />;
  }

  const canSubmit = currentAssignment.status === "In progress" || currentAssignment.status === "Late";

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-8 space-y-6 bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-xl p-5 sm:p-7 shadow-xs">
          <AssignmentDetailHeader
            title={currentAssignment.title}
            courseTitle={currentAssignment.courseTitle}
            instructorName={currentAssignment.instructorName}
            totalPoints={currentAssignment.totalPoints}
            dueDate={currentAssignment.dueDate}
          />
          <AssignmentInstructionsCard
            instructions={currentAssignment.instructions}
            attachment={currentAssignment.attachment}
          />
          {canSubmit ? (
            <>
              <AssignmentUploadDropzone file={uploadedFile} onFileSelect={setUploadedFile} />
              <AssignmentSubmitActions
                isSavedDraft={isSavedDraft}
                isSubmitting={isSubmitting}
                onSaveDraft={saveDraft}
                onSubmit={submitCurrentAssignment}
              />
            </>
          ) : (
            <p className="text-sm font-medium text-[#477337] dark:text-[#A4C294]">
              {currentAssignment.status === "Graded" && currentAssignment.scoreText
                ? t("studentAssignments.statusGraded", {
                    score: currentAssignment.scoreText.split(" / ")[0],
                    total: currentAssignment.scoreText.split(" / ")[1],
                  })
                : t("studentAssignments.statusSubmittedAwaitingGrade")}
            </p>
          )}
        </div>
        <div className="lg:col-span-4">
          <AssignmentRubricCard rubric={currentAssignment.rubric} />
        </div>
      </div>
    </div>
  );
}
