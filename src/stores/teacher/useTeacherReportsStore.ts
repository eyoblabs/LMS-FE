import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';

interface TeacherReportsState {
  reportData: Record<string, unknown> | null;
  isLoading: boolean;
  error: string | null;
  fetchReports: () => Promise<void>;
}

export const useTeacherReportsStore = create<TeacherReportsState>()(
  devtools((set) => ({
    reportData: null,
    isLoading: false,
    error: null,

    fetchReports: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<Record<string, unknown>>('/api/teacher/reports');
        set({ reportData: res.data, isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch reports';
        set({ error: message, isLoading: false });
      }
    },
  }))
);
