import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { ProgressInsight } from '@/types/teacher';

interface TeacherProgressState {
  insights: ProgressInsight[];
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  fetchInsights: () => Promise<void>;
  refreshInsights: (courseId: string, studentId?: string) => Promise<boolean>;
}

export const useTeacherProgressStore = create<TeacherProgressState>()(
  devtools((set) => ({
    insights: [],
    isLoading: false,
    isRefreshing: false,
    error: null,

    fetchInsights: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<ProgressInsight[]>('/api/teacher/progress/insights');
        set({ insights: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch progress insights';
        set({ error: message, isLoading: false });
      }
    },

    refreshInsights: async (courseId, studentId) => {
      set({ isRefreshing: true, error: null });
      try {
        const res = await axiosInstance.post<ProgressInsight[]>('/api/teacher/progress/insights/refresh', {
          course_id: courseId,
          student_id: studentId,
        });
        set({ insights: Array.isArray(res.data) ? res.data : [], isRefreshing: false });
        notifySuccess('Insights refreshed.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to refresh progress insights', isRefreshing: false });
        notifyError(err, 'Failed to refresh insights. Please try again.');
        return false;
      }
    },
  }))
);
