import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { AiLessonResult } from '@/types/teacher';

interface TeacherAiLessonState {
  result: AiLessonResult | null;
  isGenerating: boolean;
  error: string | null;
  generateLesson: (lessonId: string, topic: string) => Promise<AiLessonResult | null>;
  clearResult: () => void;
  clearError: () => void;
}

export const useTeacherAiLessonStore = create<TeacherAiLessonState>()(
  devtools((set) => ({
    result: null,
    isGenerating: false,
    error: null,

    generateLesson: async (lessonId, topic) => {
      if (!lessonId || !topic.trim()) {
        set({ error: 'Lesson and topic are required' });
        return null;
      }
      set({ isGenerating: true, error: null });
      try {
        const res = await axiosInstance.post<AiLessonResult>(
          '/api/teacher/ai/blueprints/generate-lesson',
          {
            lesson_id: lessonId,
            topic: topic.trim(),
          }
        );
        const result = res.data;
        set({ result, isGenerating: false });
        notifySuccess(`Draft saved: ${result.title}`);
        return result;
      } catch (err: unknown) {
        set({ error: 'Failed to generate lesson', isGenerating: false });
        notifyError(err, "The AI couldn't generate a lesson. Please try again.");
        return null;
      }
    },

    clearResult: () => set({ result: null }),
    clearError: () => set({ error: null }),
  }))
);
