"use client";

import React, { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useStudentAssessmentsStore } from "@/stores/student/useStudentAssessmentsStore";
import { QuizProgressBar } from "@/components/dashboard/student/assessment-quiz/QuizProgressBar";
import { QuizQuestionCard } from "@/components/dashboard/student/assessment-quiz/QuizQuestionCard";
import { QuizBottomBar } from "@/components/dashboard/student/assessment-quiz/QuizBottomBar";

export default function AssessmentQuizPage() {
  const params = useParams();
  const router = useRouter();
  const assessmentId = (params?.id as string) || "geez-module-3";

  const {
    session,
    isSubmitting,
    startSession,
    selectAnswer,
    tickTimer,
    submitSession,
  } = useStudentAssessmentsStore();

  useEffect(() => {
    if (!session || session.assessmentId !== assessmentId) {
      startSession(assessmentId);
    }
  }, [assessmentId, session, startSession]);

  // Timer interval
  useEffect(() => {
    if (!session || session.timeRemainingSeconds <= 0) return;
    const interval = setInterval(() => {
      tickTimer();
    }, 1000);
    return () => clearInterval(interval);
  }, [session, tickTimer]);

  const handleSaveAndExit = () => {
    router.push("/dashboard/assessments");
  };

  const handleSubmit = async () => {
    const success = await submitSession();
    if (success) {
      router.push("/dashboard/assessments");
    }
  };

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
          {session.questions.map((question) => (
            <QuizQuestionCard
              key={question.id}
              question={question}
              selectedOptionId={session.selectedAnswers[question.id]}
              onSelectOption={(optionId) =>
                selectAnswer(question.id, optionId)
              }
            />
          ))}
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
