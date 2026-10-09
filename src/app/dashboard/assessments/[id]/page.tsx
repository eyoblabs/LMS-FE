"use client";

import React, { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useStudentAssessmentsStore } from "@/stores/student/useStudentAssessmentsStore";
import { QuizProgressBar } from "@/components/dashboard/student/assessment-quiz/QuizProgressBar";
import { QuizQuestionCard } from "@/components/dashboard/student/assessment-quiz/QuizQuestionCard";
import { QuizBottomBar } from "@/components/dashboard/student/assessment-quiz/QuizBottomBar";
import { CheckCircle2, XCircle, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/i18n";

export default function AssessmentQuizPage() {
  const { t } = useI18n();
  const params = useParams();
  const router = useRouter();
  const assessmentId = (params?.id as string) || "";

  const {
    session,
    submissionResult,
    isLoading: isSessionLoading,
    isSubmitting,
    error,
    startSession,
    selectAnswer,
    tickTimer,
    submitSession,
    resetSession,
  } = useStudentAssessmentsStore();

  useEffect(() => {
    if (assessmentId) {
      startSession(assessmentId);
    }
    return () => {
      // Don't auto-reset on re-render, but clean up when component unmounts
    };
  }, [assessmentId, startSession]);

  // Timer interval
  useEffect(() => {
    if (!session || session.timeRemainingSeconds <= 0 || submissionResult) return;
    const interval = setInterval(() => {
      tickTimer();
    }, 1000);
    return () => clearInterval(interval);
  }, [session, tickTimer, submissionResult]);

  const handleSaveAndExit = () => {
    resetSession();
    router.push("/dashboard/assessments");
  };

  const handleSubmit = async () => {
    await submitSession();
  };

  // 1. Loading state
  if (isSessionLoading && !session) {
    return (
      <div className="max-w-3xl mx-auto py-16 text-center space-y-4">
        <Loader2 className="w-8 h-8 animate-spin text-[#30402C] dark:text-[#8AA878] mx-auto" />
        <p className="text-sm text-[#77796E] dark:text-[#A3AA9A]">
          Loading assessment questions...
        </p>
      </div>
    );
  }

  // 2. Submission Result Screen
  if (submissionResult) {
    return (
      <div className="max-w-xl mx-auto py-12 px-4">
        <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl p-8 text-center space-y-6 shadow-sm">
          {submissionResult.passed ? (
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center">
              <XCircle className="w-10 h-10" />
            </div>
          )}

          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-bricolage text-[#1E231B] dark:text-[#F3F5EE]">
              {submissionResult.passed ? "Assessment Passed!" : "Assessment Completed"}
            </h2>
            <p className="text-xs text-[#666D5D] dark:text-[#9EA894]">
              {submissionResult.passed
                ? "Congratulations! You have met the passing score criteria for this quiz."
                : "You did not reach the passing threshold this time. Review the course material and try again."}
            </p>
          </div>

          <div className="p-4 bg-[#F8F7F0] dark:bg-[#222B1E] rounded-xl border border-[#E8E6DC] dark:border-[#2D3528]">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#77796E] dark:text-[#8D9685] block">
              Final Score
            </span>
            <span className="text-4xl font-extrabold text-[#283922] dark:text-[#9DC38D]">
              {submissionResult.score}%
            </span>
          </div>

          <div className="pt-2">
            <Link
              href="/dashboard/assessments"
              onClick={resetSession}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold transition-colors shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Assessments
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 3. Error state
  if (error && !session) {
    return (
      <div className="max-w-lg mx-auto py-16 px-4 text-center space-y-4">
        <div className="p-6 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 rounded-2xl space-y-3">
          <p className="text-sm font-semibold text-red-800 dark:text-red-300">
            {error}
          </p>
          <button
            type="button"
            onClick={handleSaveAndExit}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#283922] text-white rounded-lg text-xs font-medium hover:bg-[#384F30] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Assessments
          </button>
        </div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      {/* Main Quiz Container */}
      <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        {/* Progress & Time Info */}
        <QuizProgressBar
          currentPage={session.currentPage}
          totalQuestions={session.totalQuestions}
          timeRemainingSeconds={session.timeRemainingSeconds}
        />

        <div className="border-t border-[#E8E6DC] dark:border-[#2D3528] pt-6 space-y-6">
          {session.questions.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#77796E]">
              No questions found for this quiz.
            </div>
          ) : (
            session.questions.map((question) => (
              <QuizQuestionCard
                key={question.id}
                question={question}
                selectedOptionId={session.selectedAnswers[question.id]}
                onSelectOption={(optionId) =>
                  selectAnswer(question.id, optionId)
                }
              />
            ))
          )}
        </div>
      </div>

      {/* Bottom Actions Bar */}
      <QuizBottomBar
        onSaveAndExit={handleSaveAndExit}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
