"use client";

import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { TeacherModal } from "@/data/data";
import { useTeacherQuizzesStore, useTeacherCoursesStore } from "@/stores/teacher";
import { TeacherQuiz } from "@/types/teacher";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { QuizCard, QuizQuestion, QUESTION_TYPE_TO_BACKEND } from "./quizzes/types";
import { QuizCardItem } from "./quizzes/QuizCardItem";
import { QuizBuilderModal } from "./quizzes/QuizBuilderModal";
import { ManageQuizModal } from "./quizzes/ManageQuizModal";

interface TeacherQuizzesViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

export function TeacherQuizzesView({ onOpenModal }: TeacherQuizzesViewProps) {
  const {
    quizzes: apiQuizzes,
    attempts,
    isLoading,
    attemptsLoading,
    fetchQuizzes,
    createQuiz,
    updateQuiz,
    deleteQuiz,
    publishQuiz,
    unpublishQuiz,
    fetchAttempts,
  } = useTeacherQuizzesStore();
  const { courses, fetchCourses } = useTeacherCoursesStore();

  const [createOpen, setCreateOpen] = useState(false);
  const [manageQuiz, setManageQuiz] = useState<TeacherQuiz | null>(null);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isDeletePending, setIsDeletePending] = useState(false);

  useEffect(() => {
    fetchQuizzes();
    fetchCourses();
  }, [fetchQuizzes, fetchCourses]);

  const quizzesToDisplay: QuizCard[] =
    apiQuizzes?.map((q) => ({
      id: q.id,
      title: q.title,
      subtitle: `${q.courseTitle || "Course"} · ${q.questionCount || 10} questions`,
      status: q.status || "Published",
      attemptsText: `${q.attemptsCount || 0} attempts`,
    })) || [];

  const handleOpenManage = (quizId: string) => {
    const quiz = apiQuizzes.find((q) => q.id === quizId);
    if (quiz) {
      setManageQuiz(quiz);
    }
  };

  const handleCreateQuizSave = async (
    publish: boolean,
    payload: {
      courseId: string;
      lessonId: string;
      title: string;
      timeLimit: string;
      questions: Pick<QuizQuestion, "type" | "prompt" | "options">[];
    }
  ) => {
    const targetCourse = payload.courseId || (courses[0]?.id ?? "");
    const targetLesson = payload.lessonId || "default-lesson";

    // Map builder questions to the backend contract; validate before saving.
    const questions = payload.questions
      .filter((q) => q.prompt.trim())
      .map((q) => ({
        text: q.prompt.trim(),
        question_type: QUESTION_TYPE_TO_BACKEND[q.type],
        choices: q.options
          .map((o) => ({ text: o.text.trim(), is_correct: o.isCorrect }))
          .filter((c) => c.text),
      }));

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      const choiceBased = q.question_type === "mcq" || q.question_type === "true_false";
      if (choiceBased && (!q.choices || q.choices.length < 2)) {
        toast.error(`Question ${i + 1}: fill at least 2 answer choices.`, { duration: 6000 });
        return;
      }
      if (
        choiceBased &&
        q.choices &&
        q.choices.filter((c) => c.is_correct).length !== 1
      ) {
        toast.error(`Question ${i + 1}: mark exactly one correct answer.`, { duration: 6000 });
        return;
      }
    }

    await createQuiz(targetCourse, {
      lesson: targetLesson,
      title: payload.title.trim() || "Untitled Quiz",
      time_limit_minutes: Number(payload.timeLimit) || 20,
      passing_score: 60,
      max_attempts: 3,
      randomize_order: false,
      ...(questions.length > 0 ? { questions } : {}),
    });
    void fetchQuizzes();
    setCreateOpen(false);
  };

  const handleSaveQuizEdit = async (editPayload: {
    title: string;
    timeLimit: string;
    passingScore: string;
    maxAttempts: string;
  }) => {
    if (!manageQuiz) return;
    await updateQuiz(manageQuiz.courseId, manageQuiz.id, {
      title: editPayload.title,
      time_limit_minutes: Number(editPayload.timeLimit) || 30,
      passing_score: Number(editPayload.passingScore) || 60,
      max_attempts: Number(editPayload.maxAttempts) || 3,
    });
    setManageQuiz(null);
  };

  const handleDeleteQuiz = () => {
    if (!manageQuiz) return;
    setIsDeleteConfirmOpen(true);
  };

  const confirmDeleteQuiz = async () => {
    if (!manageQuiz) return;
    setIsDeletePending(true);
    await deleteQuiz(manageQuiz.courseId, manageQuiz.id);
    setIsDeletePending(false);
    setIsDeleteConfirmOpen(false);
    setManageQuiz(null);
  };

  const handleTogglePublish = async () => {
    if (!manageQuiz) return;
    if (manageQuiz.status === "Published") {
      await unpublishQuiz(manageQuiz.courseId, manageQuiz.id);
    } else {
      await publishQuiz(manageQuiz.courseId, manageQuiz.id);
    }
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            Quizzes & Assessments
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            Create quizzes, view attempt analytics, and grade auto-scored assessments.
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer shadow-sm"
          data-tour="create-quiz-btn"
          onClick={() => setCreateOpen(true)}
        >
          <Plus className="w-4 h-4" />
          Create Quiz
        </button>
      </section>

      {isLoading && (
        <div className="flex justify-center items-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent" />
        </div>
      )}

      {/* Grid */}
      {!isLoading && quizzesToDisplay.length === 0 ? (
        <div className="py-14 text-center bg-white border border-dashed border-[#D8D8CC] rounded-2xl">
          <p className="font-bricolage text-base font-semibold text-[#38452E]">No quizzes yet</p>
          {courses.length === 0 ? (
            <p className="text-xs text-[#77796E] mt-2 max-w-md mx-auto leading-relaxed">
              Quizzes attach to a lesson inside one of your courses — create a course with at least
              one lesson first, then come back here.
            </p>
          ) : (
            <p className="text-xs text-[#77796E] mt-2 max-w-md mx-auto leading-relaxed">
              Pick a course and lesson in the builder, set your time limit and passing score, then
              publish when you are ready. New quizzes start as drafts.
            </p>
          )}
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create quiz
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quizzesToDisplay.map((quiz) => (
            <QuizCardItem key={quiz.id} quiz={quiz} onManage={handleOpenManage} />
          ))}
        </div>
      )}

      {/* Modals */}
      {createOpen && (
        <QuizBuilderModal
          courses={courses}
          selectedCourseLessons={useTeacherCoursesStore.getState().lessons}
          onClose={() => setCreateOpen(false)}
          onSave={handleCreateQuizSave}
        />
      )}

      {manageQuiz && (
        <ManageQuizModal
          quiz={manageQuiz}
          attempts={attempts}
          attemptsLoading={attemptsLoading}
          onClose={() => setManageQuiz(null)}
          onSaveEdit={handleSaveQuizEdit}
          onDelete={handleDeleteQuiz}
          onFetchAttempts={() => {
            // The quizzes list derives courseId by title-matching, which can
            // come back empty — fall back to resolving it from the courses list.
            const title = (manageQuiz.courseTitle || "").trim().toLowerCase();
            const courseId =
              manageQuiz.courseId ||
              courses.find((c) => c.title.trim().toLowerCase() === title)?.id ||
              "";
            return fetchAttempts(courseId, manageQuiz.id);
          }}
          onTogglePublish={handleTogglePublish}
        />
      )}

      <ConfirmDialog
        open={isDeleteConfirmOpen && !!manageQuiz}
        title="Delete this quiz?"
        highlightText={manageQuiz?.title}
        message="Students will lose access to it, along with all questions and attempt records. This action can't be undone."
        confirmLabel="Delete quiz"
        isPending={isDeletePending}
        onConfirm={confirmDeleteQuiz}
        onCancel={() => setIsDeleteConfirmOpen(false)}
      />
    </div>
  );
}
