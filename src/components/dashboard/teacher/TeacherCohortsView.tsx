"use client";

import React, { useState, useEffect } from "react";
import { Plus, AlertTriangle } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherCohortsStore, useTeacherCoursesStore } from "@/stores/teacher";
import { useAuthStore } from "@/stores/authStore";
import { Cohort } from "@/types/teacher";
import { CreateCohortModal } from "./cohorts/CreateCohortModal";
import { CohortEnrollmentsModal } from "./cohorts/CohortEnrollmentsModal";
import { CancelCohortModal } from "./cohorts/CancelCohortModal";
import { CohortCardItem } from "./cohorts/CohortCardItem";
import { useI18n } from "@/i18n";

interface TeacherCohortsViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

export function TeacherCohortsView({ onOpenModal }: TeacherCohortsViewProps) {
  const { t } = useI18n();
  const [createOpen, setCreateOpen] = useState(false);
  const [enrollOpenFor, setEnrollOpenFor] = useState<Cohort | null>(null);
  const [cancelOpenFor, setCancelOpenFor] = useState<Cohort | null>(null);
  const [creating, setCreating] = useState(false);

  const {
    cohorts,
    enrollments,
    isLoading,
    error,
    fetchCohorts,
    createCohort,
    cancelCohort,
    fetchEnrollments,
  } = useTeacherCohortsStore();
  const { courses, fetchCourses } = useTeacherCoursesStore();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchCohorts();
    fetchCourses();
  }, [fetchCohorts, fetchCourses]);

  const openEnrollments = async (cohort: Cohort) => {
    setEnrollOpenFor(cohort);
    await fetchEnrollments(cohort.id);
  };

  const handleCreateSubmit = async (data: {
    name: string;
    courseId: string;
    maxStudents?: number;
    startsAt?: string;
    endsAt?: string;
  }) => {
    setCreating(true);
    const created = await createCohort({
      name: data.name,
      course: data.courseId,
      teacher: user?.id || "",
      max_students: data.maxStudents,
      starts_at: data.startsAt,
      ends_at: data.endsAt,
    });
    setCreating(false);
    if (created) {
      setCreateOpen(false);
    }
  };

  const handleCancelConfirm = async (reason: string) => {
    if (!cancelOpenFor) return;
    const ok = await cancelCohort(cancelOpenFor.id, reason);
    if (ok) {
      setCancelOpenFor(null);
    }
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("cohorts.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            {t("cohorts.subtitle")}
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
          onClick={() => setCreateOpen(true)}
        >
          <Plus className="w-4 h-4" />
          {t("cohorts.createCta")}
        </button>
      </section>

      {error && (
        <div className="flex items-center gap-2 bg-[#F8E3E3] border border-[#F0C8C0] text-[#A33A2C] rounded-xl px-4 py-3 text-xs font-bold">
          <AlertTriangle className="w-4 h-4" />
          {error}
        </div>
      )}

      {isLoading && (
        <div className="flex justify-center items-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent" />
        </div>
      )}

      {/* COHORT CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {!isLoading && cohorts.length === 0 && (
          <div className="col-span-full py-12 text-center text-xs text-[#77796E] bg-white border border-dashed border-[#D8D8CC] rounded-xl">
            {t("cohorts.emptyState")}
          </div>
        )}
        {cohorts.map((cohort) => (
          <CohortCardItem
            key={cohort.id}
            cohort={cohort}
            onOpenEnrollments={openEnrollments}
            onOpenCancel={setCancelOpenFor}
          />
        ))}
      </div>

      {/* MODALS */}
      {createOpen && (
        <CreateCohortModal
          courses={courses}
          creating={creating}
          onClose={() => setCreateOpen(false)}
          onSubmit={handleCreateSubmit}
        />
      )}

      {enrollOpenFor && (
        <CohortEnrollmentsModal
          cohort={enrollOpenFor}
          enrollments={enrollments}
          onClose={() => setEnrollOpenFor(null)}
        />
      )}

      {cancelOpenFor && (
        <CancelCohortModal
          cohort={cancelOpenFor}
          onClose={() => setCancelOpenFor(null)}
          onConfirm={handleCancelConfirm}
        />
      )}
    </div>
  );
}
