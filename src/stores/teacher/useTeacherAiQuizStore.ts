import { create } from 'zustand';
import { teacherApi, AiQuizResult } from '@/lib/api/teacherApi';

interface TeacherAiQuizState {
  result: AiQuizResult | null;
  isGenerating: boolean;
  error: string | null;
  generateQuiz: (lessonId: string, topic: string) => Promise<AiQuizResult | null>;
  clearError: () => void;
}

export const useTeacherAiQuizStore = create<TeacherAiQuizState>((set) => ({
  result: null,
  isGenerating: false,
  error: null,

  generateQuiz: async (lessonId, topic) => {
    set({ isGenerating: true, error: null });
    try {
      const result = await teacherApi.generateAiQuiz(lessonId, topic);
      set({ result, isGenerating: false });
      return result;
    } catch (err: any) {
      set({ error: err.message || 'Failed to generate quiz', isGenerating: false });
      return null;
    }
  },

  clearError: () => set({ error: null }),
}));
