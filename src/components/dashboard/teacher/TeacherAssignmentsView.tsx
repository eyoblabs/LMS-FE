"use client";

import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherAssignmentsStore, useTeacherCoursesStore } from "@/stores/teacher";
import { TeacherAssignment } from "@/types/teacher";
import { AssignmentCardItem, AssignmentCardData } from "./assignments/AssignmentCardItem";
import { AssignmentGradingModal } from "./assignments/AssignmentGradingModal";
import { CreateAssignmentModal } from "./assignments/CreateAssignmentModal";

interface TeacherAssignmentsViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

const fallbackAssignments: AssignmentCardData[] = [
  {
    id: "as-1",
    title: "Qene Meter Written Practice",
    courseTitle: "Qene Composition",
    dueText: "Due tomorrow, 11:59 PM",
    submittedCount: 28,
    totalStudents: 34,
    status: "Active",
    raw: {
      id: "as-1",
      courseId: "course-1",
      title: "Qene Meter Written Practice",
      dueDate: "Tomorrow",
      courseTitle: "Qene Composition",
      submittedCount: 28,
      totalStudents: 34,
      status: "Active",
    },
  },
  {
    id: "as-2",
    title: "Ge’ez Grammar Translation",
    courseTitle: "Ge’ez Language L1",
    dueText: "Due Aug 14",
    submittedCount: 42,
    totalStudents: 42,
    status: "Past Due",
    raw: {
      id: "as-2",
      courseId: "course-2",
      title: "Ge’ez Grammar Translation",
      dueDate: "Aug 14",
      courseTitle: "Ge’ez Language L1",
      submittedCount: 42,
      totalStudents: 42,
      status: "Closed",
    },
  },
];

export function TeacherAssignmentsView({}: TeacherAssignmentsViewProps) {
  const [createOpen, setCreateOpen] = useState(false);
  const [gradingAssignment, setGradingAssignment] = useState<TeacherAssignment | null>(null);
  const [creating, setCreating] = useState(false);

  const {
    assignments: apiAssignments,
    submissions,
    isLoading,
    submissionsLoading,
    fetchAssignments,
    fetchSubmissions,
    gradeSubmission,
  } = useTeacherAssignmentsStore();
  const { courses, fetchCourses } = useTeacherCoursesStore();

  useEffect(() => {
    fetchAssignments();
    fetchCourses();
  }, [fetchAssignments, fetchCourses]);

  const cardsToDisplay: AssignmentCardData[] =
    apiAssignments && apiAssignments.length > 0
      ? apiAssignments.map((a) => ({
          id: a.id,
          title: a.title,
          courseTitle: a.courseTitle || "Enrolled Course",
          dueText: a.dueDate ? `Due ${new Date(a.dueDate).toLocaleDateString()}` : "No due date",
          submittedCount: a.submittedCount || 0,
          totalStudents: a.totalStudents || 30,
          status: "Active" as const,
          raw: a,
        }))
      : fallbackAssignments;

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
            Assignments & Homework
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            Create assignments, review submissions, and enter grades for your students.
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer shadow-sm"
          onClick={() => setCreateOpen(true)}
          data-tour="create-assignment-btn"
        >
          <Plus className="w-4 h-4" />
          Create Assignment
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

      {/* Modals */}
      {createOpen && (
        <CreateAssignmentModal
          courses={courses}
          creating={creating}
          onClose={() => setCreateOpen(false)}
          onSubmit={async () => {
            setCreating(true);
            setCreating(false);
            setCreateOpen(false);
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
