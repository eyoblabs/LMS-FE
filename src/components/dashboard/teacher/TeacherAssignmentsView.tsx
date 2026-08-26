"use client";

import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherAssignmentsStore, useTeacherCoursesStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { TeacherAssignment } from "@/types/teacher";
import { AssignmentCardItem, AssignmentCardData } from "./assignments/AssignmentCardItem";
import { AssignmentGradingModal } from "./assignments/AssignmentGradingModal";
import { CreateAssignmentModal } from "./assignments/CreateAssignmentModal";

interface TeacherAssignmentsViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

export function TeacherAssignmentsView({}: TeacherAssignmentsViewProps) {
  const [createOpen, setCreateOpen] = useState(false);
  const [gradingAssignment, setGradingAssignment] = useState<TeacherAssignment | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const { t } = useI18n();

  const {
    assignments: apiAssignments,
    submissions,
    isLoading,
    submissionsLoading,
    fetchAssignments,
    createAssignment,
    fetchSubmissions,
    gradeSubmission,
  } = useTeacherAssignmentsStore();
  const { courses, fetchCourses } = useTeacherCoursesStore();

  useEffect(() => {
    fetchAssignments();
    fetchCourses();
  }, [fetchAssignments, fetchCourses]);

  const cardsToDisplay: AssignmentCardData[] =
    apiAssignments?.map((a) => ({
      id: a.id,
      title: a.title,
      courseTitle: a.courseTitle || "Enrolled Course",
      dueText: a.dueDate ? t("assignments.due", { d: new Date(a.dueDate).toLocaleDateString() }) : t("assignments.noDueDate"),
      submittedCount: a.submittedCount || 0,
      totalStudents: a.totalStudents || 30,
      status: (a.status === "Draft" || a.status === "Closed" ? a.status : "Active") as AssignmentCardData["status"],
      raw: a,
    })) || [];

  const handleOpenGrading = (raw: TeacherAssignment) => {
    setGradingAssignment(raw);
    if (raw.courseId) {
      fetchSubmissions(raw.courseId, raw.id);
    }
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("assignments.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            {t("assignments.subtitle")}
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer shadow-sm"
          onClick={() => setCreateOpen(true)}
          data-tour="create-assignment-btn"
        >
          <Plus className="w-4 h-4" />
          {t("assignments.create")}
        </button>
      </section>

      {isLoading && (
        <div className="flex justify-center items-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent" />
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cardsToDisplay.map((card) => (
          <AssignmentCardItem key={card.id} card={card} onOpenGrading={handleOpenGrading} />
        ))}
      </div>

      {!isLoading && cardsToDisplay.length === 0 && (
        <div className="bg-white border border-[#E8E6DC] rounded-2xl p-10 text-center">
          <p className="text-sm font-bold font-bricolage text-[#292907]">{t("assignments.noAssignmentsTitle")}</p>
          <p className="text-xs text-[#77796E] mt-1.5">
            {t("assignments.noAssignmentsBody")}
          </p>
        </div>
      )}

      {/* Modals */}
      {createOpen && (
        <CreateAssignmentModal
          courses={courses}
          creating={isCreating}
          onClose={() => setCreateOpen(false)}
          onSubmit={async (data) => {
            setIsCreating(true);
            const ok = await createAssignment(data);
            setIsCreating(false);
            if (ok) setCreateOpen(false);
          }}
        />
      )}

      {gradingAssignment && (
        <AssignmentGradingModal
          assignment={gradingAssignment}
          submissions={submissions}
          submissionsLoading={submissionsLoading}
          onClose={() => setGradingAssignment(null)}
          onGradeSubmission={async (subId, score, feedback) => {
            if (gradingAssignment.courseId) {
              await gradeSubmission(gradingAssignment.courseId, gradingAssignment.id, subId, {
                score,
                feedback,
              });
            }
          }}
        />
      )}
    </div>
  );
}
