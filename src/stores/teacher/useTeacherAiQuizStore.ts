import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { AiQuizResult } from '@/types/teacher';

interface TeacherAiQuizState {
  result: AiQuizResult | null;
  isGenerating: boolean;
  error: string | null;
  generateQuiz: (lessonId: string, topic: string) => Promise<AiQuizResult | null>;
  clearError: () => void;
}

export const useTeacherAiQuizStore = create<TeacherAiQuizState>()(
  devtools((set) => ({
    result: null,
    isGenerating: false,
    error: null,

    generateQuiz: async (lessonId, topic) => {
      set({ isGenerating: true, error: null });
      try {
        const res = await axiosInstance.post<AiQuizResult>('/api/teacher/ai/quiz/generate', {
          lesson_id: lessonId,
          topic,
        });
        const result = res.data;
        set({ result, isGenerating: false });
        notifySuccess('Quiz drafted by AI. Review it before publishing.');
        return result;
      } catch (err: unknown) {
        set({ error: 'Failed to generate quiz', isGenerating: false });
        notifyError(err, "The AI couldn't generate a quiz. Please try again.");
        return null;
      }
    },

    clearError: () => set({ error: null }),
  }))
);
