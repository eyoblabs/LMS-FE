import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import type { AdminAnalytics, AdminHealthResponse } from '@/types/admin/analytics';

interface AdminAnalyticsState {
  data: AdminAnalytics | null;
  health: AdminHealthResponse | null;
  isLoading: boolean;
  error: string | null;
  lastFetchedAt: number | null;
  fetchAnalytics: (force?: boolean) => Promise<void>;
  fetchHealth: () => Promise<void>;
}

export const useAdminAnalyticsStore = create<AdminAnalyticsState>()(
  devtools((set) => ({
    data: null,
    health: null,
    isLoading: false,
    error: null,
    lastFetchedAt: null,

    fetchAnalytics: async (force = false) => {
      if (useAdminAnalyticsStore.getState().isLoading) return;
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<AdminAnalytics>('/api/admin/analytics', {
          params: force ? { refresh: 1 } : undefined,
        });
        set({ data: res.data, isLoading: false, lastFetchedAt: Date.now() });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch analytics';
        set({ error: message, isLoading: false });
      }
    },

    fetchHealth: async () => {
      try {
        const res = await axiosInstance.get<AdminHealthResponse>('/api/admin/health');
        set({ health: res.data });
      } catch {
        set({
          health: {
            status: 'degraded',
            services: { database: 'error', cache: 'error' },
            latencyMs: null,
          },
        });
      }
    },
  }))
);