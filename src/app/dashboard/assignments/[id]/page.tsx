"use client";

import React, { useEffect } from "react";
import { useParams } from "next/navigation";
import { useStudentAssignmentsStore } from "@/stores/student/useStudentAssignmentsStore";
import { AssignmentDetailHeader } from "@/components/dashboard/student/assignment-detail/AssignmentDetailHeader";
import { AssignmentInstructionsCard } from "@/components/dashboard/student/assignment-detail/AssignmentInstructionsCard";
import { AssignmentUploadDropzone } from "@/components/dashboard/student/assignment-detail/AssignmentUploadDropzone";
import { AssignmentSubmitActions } from "@/components/dashboard/student/assignment-detail/AssignmentSubmitActions";
import { AssignmentRubricCard } from "@/components/dashboard/student/assignment-detail/AssignmentRubricCard";
import { AssignmentDetailSkeleton } from "@/components/dashboard/student/assignment-detail/AssignmentDetailSkeleton";

export default function AssignmentDetailPage() {
  const params = useParams();
  const assignmentId = (params?.id as string) || "grammar-exercises-noun-forms";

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
    fetchAssignmentDetail(assignmentId);
  }, [assignmentId, fetchAssignmentDetail]);

  if (isLoading || !currentAssignment) {
    return <AssignmentDetailSkeleton />;
  }

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Instructions & Submission */}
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
          <AssignmentUploadDropzone
            file={uploadedFile}
            onFileSelect={setUploadedFile}
          />
          <AssignmentSubmitActions
            isSavedDraft={isSavedDraft}
            isSubmitting={isSubmitting}
            onSaveDraft={saveDraft}
            onSubmit={submitCurrentAssignment}
          />
        </div>

        {/* Right Column: Rubric */}
        <div className="lg:col-span-4">
          <AssignmentRubricCard rubric={currentAssignment.rubric} />
        </div>
      </div>
    </div>
  );
}
