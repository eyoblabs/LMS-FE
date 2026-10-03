import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { toast } from 'sonner';
import { extractErrorMessage } from '@/lib/utils';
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
  isInviteOpen: boolean;

  fetchReviewers: (page?: number) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (filter: 'all' | 'active' | 'inactive') => void;
  setPage: (page: number) => void;
  openDrawer: (reviewer: AdminGemgamiUser) => void;
  closeDrawer: () => void;
  openInvite: () => void;
  closeInvite: () => void;
  toggleStatus: (id: string, isActive: boolean) => Promise<boolean>;
  inviteReviewer: (payload: { name: string; email: string; phone?: string; ordinationTitle?: string; specialization?: string }) => Promise<boolean>;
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
    isInviteOpen: false,

    openInvite: () => set({ isInviteOpen: true }),
    closeInvite: () => set({ isInviteOpen: false }),

    inviteReviewer: async (payload) => {
      try {
        await axiosInstance.post('/api/admin/users', { ...payload, role: 'committee', temp_password_provided: true });
        toast.success(`Committee reviewer invitation sent to ${payload.email}`);
        get().closeInvite();
        await get().fetchReviewers(1);
        return true;
      } catch (err: unknown) {
        const msg = extractErrorMessage(err, 'Failed to send reviewer invitation');
        toast.error(msg);
        return false;
      }
    },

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
        if (state.searchQuery.trim()) params.q = state.searchQuery.trim();

        const res = await axiosInstance.get<AdminGemgamiPaginatedResponse>('/api/admin/users', { params });
        let results = res.data.results || [];
        if (state.statusFilter === 'active') results = results.filter((r) => r.isActive);
        else if (state.statusFilter === 'inactive') results = results.filter((r) => !r.isActive);

        set({ reviewers: results, totalCount: res.data.count || 0, currentPage: pageToFetch, isLoading: false });
      } catch (err: unknown) {
        set({ error: extractErrorMessage(err, 'Failed to fetch Gemgami reviewers'), isLoading: false });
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

    openDrawer: (reviewer) => set({ selectedReviewer: reviewer, isDrawerOpen: true }),
    closeDrawer: () => set({ isDrawerOpen: false, selectedReviewer: null }),

    toggleStatus: async (id, isActive) => {
      try {
        await axiosInstance.patch(`/api/admin/users/${id}`, { is_active: isActive });
        set((state) => ({
          reviewers: state.reviewers.map((r) => (r.id === id ? { ...r, isActive } : r)),
          selectedReviewer: state.selectedReviewer?.id === id ? { ...state.selectedReviewer, isActive } : state.selectedReviewer,
        }));
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, 'Failed to update reviewer status'));
        return false;
      }
    },
  }))
);
