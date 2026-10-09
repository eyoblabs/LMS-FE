"use client";

import React, { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { ModalPortal } from "@/components/ui/modal";
import { Course } from "@/types/teacher";
import { useTeacherCoursesStore } from "@/stores/teacher";
import { QuestionType, QuizQuestion, buildOptionsForType } from "./types";
import { QuestionTypeTabs } from "./QuestionTypeTabs";
import { QuestionCardItem } from "./QuestionCardItem";
import { QuizBuilderTopFields } from "./QuizBuilderTopFields";
import { QuizSchedulingFields } from "./QuizSchedulingFields";
import { useI18n } from "@/i18n";

interface QuizBuilderModalProps {
  courses: Course[];
  selectedCourseLessons: { id: string; title: string }[];
  onClose: () => void;
  onSave: (publish: boolean, payload: {
    courseId: string;
    lessonId: string;
    title: string;
    timeLimit: string;
    questions: QuizQuestion[];
  }) => Promise<void>;
}

export function QuizBuilderModal({
  courses,
  selectedCourseLessons,
  onClose,
  onSave,
}: QuizBuilderModalProps) {
  const { t } = useI18n();
  const [courseId, setCourseId] = useState(courses[0]?.id || "");
  const [lessonId, setLessonId] = useState("");
  const [courseLessons, setCourseLessons] = useState<{ id: string; title: string }[]>(
    selectedCourseLessons || []
  );
  const [quizTitle, setQuizTitle] = useState("Course Quiz");
  const [timeLimit, setTimeLimit] = useState("20");
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");

  const handleCourseChange = (newCourseId: string) => {
    setCourseId(newCourseId);
    if (!newCourseId) {
      setCourseLessons([]);
      setLessonId("");
      return;
    }
    void useTeacherCoursesStore
      .getState()
      .fetchCourseDetail(newCourseId)
      .then((detail) => {
        const fetchedLessons = detail?.lessons || [];
        setCourseLessons(fetchedLessons);
        setLessonId(fetchedLessons[0]?.id || "");
      })
      .catch(() => {
        setCourseLessons([]);
        setLessonId("");
      });
  };

  useEffect(() => {
    const initialCourseId = courses[0]?.id;
    if (!initialCourseId) return;

    let isCancelled = false;
    void useTeacherCoursesStore
      .getState()
      .fetchCourseDetail(initialCourseId)
      .then((detail) => {
        if (isCancelled) return;
        const fetchedLessons = detail?.lessons || [];
        setCourseLessons(fetchedLessons);
        setLessonId(fetchedLessons[0]?.id || "");
      });

    return () => {
      isCancelled = true;
    };
  }, [courses]);

  const [selectedQuestionType, setSelectedQuestionType] = useState<QuestionType>("Multiple Choice");
  const [questions, setQuestions] = useState<QuizQuestion[]>([
    {
      id: "q-1",
      type: "Multiple Choice",
      prompt: "What are the eight classical types of Qene?",
      options: [
        { id: "opt-1", text: "ግጥም, ስብከት, ዜማ...", isCorrect: true },
        { id: "opt-2", text: "Only four types exist", isCorrect: false },
        { id: "opt-3", text: "It varies by region only", isCorrect: false },
      ],
    },
  ]);

  const [saving, setSaving] = useState(false);

  const addQuestion = () => {
    const newId = `q-${crypto.randomUUID()}`;
    const newQ: QuizQuestion = {
      id: newId,
      type: selectedQuestionType,
      prompt: "",
      options: buildOptionsForType(selectedQuestionType),
      sampleAnswer: "",
    };
    setQuestions([...questions, newQ]);
  };

  // Re-renders this question's answer template when its type changes.
  const changeQuestionType = (qIndex: number, type: QuestionType) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === qIndex
          ? { ...q, type, options: buildOptionsForType(type) }
          : q
      )
    );
  };

  const updateSampleAnswer = (qIndex: number, text: string) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === qIndex ? { ...q, sampleAnswer: text } : q))
    );
  };

  const removeQuestion = (qIndex: number) => {
    if (questions.length === 1) return;
    setQuestions(questions.filter((_, idx) => idx !== qIndex));
  };

  const updateQuestionPrompt = (qIndex: number, text: string) => {
    const updated = [...questions];
    updated[qIndex].prompt = text;
    setQuestions(updated);
  };

  const addOption = (qIndex: number) => {
    const updated = [...questions];
    updated[qIndex].options.push({
      id: `opt-${crypto.randomUUID()}`,
      text: "",
      isCorrect: false,
    });
    setQuestions(updated);
  };

  const removeOption = (qIndex: number, optIndex: number) => {
    const updated = [...questions];
    if (updated[qIndex].options.length <= 2) return;
    updated[qIndex].options = updated[qIndex].options.filter((_, idx) => idx !== optIndex);
    setQuestions(updated);
  };

  const updateOptionText = (qIndex: number, optIndex: number, text: string) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex].text = text;
    setQuestions(updated);
  };

  const selectCorrectOption = (qIndex: number, optIndex: number) => {
    const updated = [...questions];
    updated[qIndex].options.forEach((opt, idx) => {
      opt.isCorrect = idx === optIndex;
    });
    setQuestions(updated);
  };

  const handleSave = async (publish: boolean) => {
    if (!courseId) {
      toast.error(t("quizzes.selectCourseFirst") || "Please select a course first.");
      return;
    }
    if (!lessonId) {
      toast.error(
        "Please select a lesson for this quiz. If this course has no lessons, please create a lesson first."
      );
      return;
    }
    setSaving(true);
    try {
      await onSave(publish, {
        courseId,
        lessonId,
        title: quizTitle,
        timeLimit,
        questions,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl border border-[#E0E2D7] w-full max-w-4xl overflow-hidden animate-scaleUp max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#EFEEE7] flex items-center justify-between bg-[#FAFAF6] shrink-0">
          <h2 className="text-lg font-bold font-bricolage text-[#292907]">{t("quizzes.builderTitle")}</h2>
          <button
            type="button"
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] hover:bg-black/5 transition-colors cursor-pointer"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1 bg-[#FCFCFA]">
          <QuizBuilderTopFields
            courses={courses}
            selectedCourseLessons={courseLessons}
            courseId={courseId}
            setCourseId={handleCourseChange}
            lessonId={lessonId}
            setLessonId={setLessonId}
            quizTitle={quizTitle}
            setQuizTitle={setQuizTitle}
            timeLimit={timeLimit}
            setTimeLimit={setTimeLimit}
          />

          <QuestionTypeTabs
            selectedType={selectedQuestionType}
            onSelectType={setSelectedQuestionType}
          />
          <p className="-mt-3 text-[11px] text-[#A1A397]">
            {t("quizzes.builderTypeHint")}
          </p>

          {/* Dynamic Questions List */}
          <div className="space-y-4">
            {questions.map((q, qIdx) => (
              <QuestionCardItem
                key={q.id}
                question={q}
                index={qIdx}
                totalQuestions={questions.length}
                onRemove={() => removeQuestion(qIdx)}
                onChangeType={(type) => changeQuestionType(qIdx, type)}
                onUpdatePrompt={(text) => updateQuestionPrompt(qIdx, text)}
                onAddOption={() => addOption(qIdx)}
                onRemoveOption={(optIdx) => removeOption(qIdx, optIdx)}
                onUpdateOptionText={(optIdx, text) => updateOptionText(qIdx, optIdx, text)}
                onSelectCorrectOption={(optIdx) => selectCorrectOption(qIdx, optIdx)}
                onUpdateSampleAnswer={(text) => updateSampleAnswer(qIdx, text)}
              />
            ))}

            <button
              type="button"
              onClick={addQuestion}
              className="text-xs font-bold text-[#30402C] hover:text-[#42563A] transition-colors flex items-center gap-1 cursor-pointer pt-1"
            >
              + {t("quizzes.addAnotherQuestion")}
            </button>
          </div>

          <QuizSchedulingFields
            scheduleDate={scheduleDate}
            setScheduleDate={setScheduleDate}
            scheduleTime={scheduleTime}
            setScheduleTime={setScheduleTime}
          />
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#FAFAF6] border-t border-[#EFEEE7] flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            className="px-5 py-2.5 border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
            disabled={saving}
            onClick={() => handleSave(false)}
          >
            {t("quizzes.saveAsDraft")}
          </button>
          <button
            type="button"
            className="px-5 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors disabled:opacity-50 flex items-center gap-1.5 shadow-xs cursor-pointer"
            disabled={saving || !quizTitle.trim()}
            onClick={() => handleSave(true)}
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
            {saving ? t("quizzes.publishing") : t("quizzes.publishQuizBtn")}
          </button>
        </div>
      </div>
    </ModalPortal>
  );
}
