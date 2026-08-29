import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import type { LiturgicalBrief } from '@/types/liturgical';

interface LiturgicalState {
  brief: LiturgicalBrief | null;
  isLoading: boolean;
  error: string | null;
  fetchTodayBrief: () => Promise<LiturgicalBrief | null>;
}

export const useLiturgicalStore = create<LiturgicalState>()(
  devtools((set) => ({
    brief: null,
    isLoading: true,
    error: null,

    fetchTodayBrief: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<LiturgicalBrief>('/api/liturgical-calendar/today');
        const brief = res.data ?? null;
        set({ brief, isLoading: false, error: null });
        return brief;
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch liturgical brief';
        set({ isLoading: false, error: message });
        return null;
      }
    },
  }))
);
