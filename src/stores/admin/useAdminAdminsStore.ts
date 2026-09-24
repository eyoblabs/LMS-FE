import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { toast } from 'sonner';
import { useAuthStore } from '@/stores/authStore';
import { AdminPortalUser, AdminAdminsPaginatedResponse } from '@/types/admin/adminUser';

interface AdminAdminsState {
  admins: AdminPortalUser[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  searchQuery: string;
  statusFilter: 'all' | 'active' | 'inactive';
  isLoading: boolean;
  error: string | null;
  selectedAdmin: AdminPortalUser | null;
  isDrawerOpen: boolean;

  fetchAdmins: (page?: number) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (filter: 'all' | 'active' | 'inactive') => void;
  setPage: (page: number) => void;
  openDrawer: (adminUser: AdminPortalUser) => void;
  closeDrawer: () => void;
  toggleStatus: (id: string, isActive: boolean) => Promise<boolean>;
}

export const useAdminAdminsStore = create<AdminAdminsState>()(
  devtools((set, get) => ({
    admins: [],
    totalCount: 0,
    currentPage: 1,
    pageSize: 10,
    searchQuery: '',
    statusFilter: 'all',
    isLoading: false,
    error: null,
    selectedAdmin: null,
    isDrawerOpen: false,

    fetchAdmins: async (page) => {
      const state = get();
      const pageToFetch = page ?? state.currentPage;
      set({ isLoading: true, error: null });

      try {
        const params: Record<string, string | number> = {
          role: 'admin',
          page: pageToFetch,
          page_size: state.pageSize,
        };

        if (state.searchQuery.trim()) {
          params.q = state.searchQuery.trim();
        }

        const res = await axiosInstance.get<AdminAdminsPaginatedResponse>('/api/admin/users', {
          params,
        });

        let results = res.data.results || [];
        if (state.statusFilter === 'active') {
          results = results.filter((a) => a.isActive);
        } else if (state.statusFilter === 'inactive') {
          results = results.filter((a) => !a.isActive);
        }

        set({
          admins: results,
          totalCount: res.data.count || 0,
          currentPage: pageToFetch,
          isLoading: false,
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to fetch platform admins';
        set({ error: msg, isLoading: false });
      }
    },

    setSearchQuery: (searchQuery) => {
      set({ searchQuery, currentPage: 1 });
      get().fetchAdmins(1);
    },

    setStatusFilter: (statusFilter) => {
      set({ statusFilter, currentPage: 1 });
      get().fetchAdmins(1);
    },

    setPage: (currentPage) => {
      set({ currentPage });
      get().fetchAdmins(currentPage);
    },

    openDrawer: (adminUser) => {
      set({ selectedAdmin: adminUser, isDrawerOpen: true });
    },

    closeDrawer: () => {
      set({ isDrawerOpen: false, selectedAdmin: null });
    },

    toggleStatus: async (id, isActive) => {
      if (!isActive) {
        const currentUser = useAuthStore.getState().user;
        const currentId = currentUser?.id ? String(currentUser.id).trim() : '';
        const targetAdmin = get().admins.find((a) => a.id === id);
        const emailMatch =
          Boolean(currentUser?.email && targetAdmin?.email) &&
          currentUser?.email?.toLowerCase() === targetAdmin?.email?.toLowerCase();

        if ((currentId && currentId === String(id).trim()) || emailMatch) {
          toast.error('Administrators cannot suspend their own account.');
          return false;
        }
      }

      try {
        await axiosInstance.patch(`/api/admin/users/${id}`, { is_active: isActive });
        set((state) => ({
          admins: state.admins.map((a) => (a.id === id ? { ...a, isActive } : a)),
          selectedAdmin:
            state.selectedAdmin?.id === id
              ? { ...state.selectedAdmin, isActive }
              : state.selectedAdmin,
        }));
        return true;
      } catch (err: unknown) {
        console.error('Failed to toggle admin status:', err);
        const errObj = err as { response?: { data?: { error?: string; detail?: string } } };
        const msg =
          errObj?.response?.data?.error ||
          errObj?.response?.data?.detail ||
          'Failed to update administrator status';
        toast.error(msg);
        return false;
      }
    },
  }))
);
