import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { AdminGemgamiUser, AdminGemgamiPaginatedResponse } from '@/types/admin/gemgami';

interface AdminGemgamiState {
  reviewers: AdminGemgamiUser[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  searchQuery: string;
  statusFilter: 'all' | 'active' | 'inactive';
  isLoading: boolean;
  error: string | null;
  selectedReviewer: AdminGemgamiUser | null;
  isDrawerOpen: boolean;

  fetchReviewers: (page?: number) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (filter: 'all' | 'active' | 'inactive') => void;
  setPage: (page: number) => void;
  openDrawer: (reviewer: AdminGemgamiUser) => void;
  closeDrawer: () => void;
  toggleStatus: (id: string, isActive: boolean) => Promise<boolean>;
}

export const useAdminGemgamiStore = create<AdminGemgamiState>()(
  devtools((set, get) => ({
    reviewers: [],
    totalCount: 0,
    currentPage: 1,
    pageSize: 10,
    searchQuery: '',
    statusFilter: 'all',
    isLoading: false,
    error: null,
    selectedReviewer: null,
    isDrawerOpen: false,

    fetchReviewers: async (page) => {
      const state = get();
      const pageToFetch = page ?? state.currentPage;
      set({ isLoading: true, error: null });

      try {
        const params: Record<string, string | number> = {
          role: 'gemgami',
          page: pageToFetch,
          page_size: state.pageSize,
        };

        if (state.searchQuery.trim()) {
          params.q = state.searchQuery.trim();
        }

        const res = await axiosInstance.get<AdminGemgamiPaginatedResponse>('/api/admin/users', {
          params,
        });

        let results = res.data.results || [];
        if (state.statusFilter === 'active') {
          results = results.filter((r) => r.isActive);
        } else if (state.statusFilter === 'inactive') {
          results = results.filter((r) => !r.isActive);
        }

        set({
          reviewers: results,
          totalCount: res.data.count || 0,
          currentPage: pageToFetch,
          isLoading: false,
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to fetch Gemgami reviewers';
        set({ error: msg, isLoading: false });
      }
    },

    setSearchQuery: (searchQuery) => {
      set({ searchQuery, currentPage: 1 });
      get().fetchReviewers(1);
    },

    setStatusFilter: (statusFilter) => {
      set({ statusFilter, currentPage: 1 });
      get().fetchReviewers(1);
    },

    setPage: (currentPage) => {
      set({ currentPage });
      get().fetchReviewers(currentPage);
    },

    openDrawer: (reviewer) => {
      set({ selectedReviewer: reviewer, isDrawerOpen: true });
    },

    closeDrawer: () => {
      set({ isDrawerOpen: false, selectedReviewer: null });
    },

    toggleStatus: async (id, isActive) => {
      try {
        await axiosInstance.patch(`/api/admin/users/${id}`, { is_active: isActive });
        set((state) => ({
          reviewers: state.reviewers.map((r) => (r.id === id ? { ...r, isActive } : r)),
          selectedReviewer:
            state.selectedReviewer?.id === id
              ? { ...state.selectedReviewer, isActive }
              : state.selectedReviewer,
        }));
        return true;
      } catch (err: unknown) {
        console.error('Failed to toggle Gemgami reviewer status:', err);
        return false;
      }
    },
  }))
);
