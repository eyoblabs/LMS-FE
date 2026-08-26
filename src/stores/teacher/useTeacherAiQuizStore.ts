import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { useTeacherQuizzesStore } from './useTeacherQuizzesStore';
import { AiQuizResult } from '@/types/teacher';

export interface GenerateQuizOptions {
  questionCount?: number;
  timeLimitMinutes?: number;
  passingScore?: number;
}

interface TeacherAiQuizState {
  result: AiQuizResult | null;
  isGenerating: boolean;
  error: string | null;
  generateQuiz: (
    courseId: string,
    lessonId: string,
    topic: string,
    options?: GenerateQuizOptions
  ) => Promise<AiQuizResult | null>;
  clearResult: () => void;
  clearError: () => void;
}

export const useTeacherAiQuizStore = create<TeacherAiQuizState>()(
  devtools((set) => ({
    result: null,
    isGenerating: false,
    error: null,

    generateQuiz: async (courseId, lessonId, topic, options) => {
      if (!courseId || !lessonId || !topic.trim()) {
        set({ error: 'Course, lesson and topic are required' });
        return null;
      }
      set({ isGenerating: true, error: null });
      try {
        // NOTE: this is the real proxy route — the AI saves a full draft
        // quiz (questions + choices) on the backend before responding.
        const res = await axiosInstance.post<AiQuizResult>(
          '/api/teacher/ai/blueprints/generate-quiz',
          {
            course_id: courseId,
            lesson_id: lessonId,
            topic: topic.trim(),
            question_count: options?.questionCount ?? 5,
            time_limit_minutes: options?.timeLimitMinutes ?? 15,
            passing_score: options?.passingScore ?? 60,
          }
        );
        const result = res.data;
        set({ result, isGenerating: false });

        // The draft quiz now exists server-side — refresh My Quizzes so it
        // appears there immediately.
        void useTeacherQuizzesStore.getState().fetchQuizzes();

        notifySuccess(`Draft saved to Quizzes: ${result.title}`);
        return result;
      } catch (err: unknown) {
        set({ error: 'Failed to generate quiz', isGenerating: false });
        notifyError(err, "The AI couldn't generate a quiz. Please try again.");
        return null;
      }
    },

    clearResult: () => set({ result: null }),
    clearError: () => set({ error: null }),
  }))
);
