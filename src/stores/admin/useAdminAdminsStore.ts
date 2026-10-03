import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { toast } from 'sonner';
import { extractErrorMessage } from '@/lib/utils';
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
  isInviteOpen: boolean;

  fetchAdmins: (page?: number) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (filter: 'all' | 'active' | 'inactive') => void;
  setPage: (page: number) => void;
  openDrawer: (adminUser: AdminPortalUser) => void;
  closeDrawer: () => void;
  openInvite: () => void;
  closeInvite: () => void;
  toggleStatus: (id: string, isActive: boolean) => Promise<boolean>;
  inviteAdmin: (payload: { name: string; email: string; phone?: string; department?: string }) => Promise<boolean>;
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
    isInviteOpen: false,

    openInvite: () => set({ isInviteOpen: true }),
    closeInvite: () => set({ isInviteOpen: false }),

    inviteAdmin: async (payload) => {
      try {
        await axiosInstance.post('/api/admin/users', { ...payload, role: 'admin', temp_password_provided: true });
        toast.success(`Administrator invitation sent to ${payload.email}`);
        get().closeInvite();
        await get().fetchAdmins(1);
        return true;
      } catch (err: unknown) {
        const msg = extractErrorMessage(err, 'Failed to send admin invitation');
        toast.error(msg);
        return false;
      }
    },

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
        if (state.searchQuery.trim()) params.q = state.searchQuery.trim();

        const res = await axiosInstance.get<AdminAdminsPaginatedResponse>('/api/admin/users', { params });
        let results = res.data.results || [];
        if (state.statusFilter === 'active') results = results.filter((a) => a.isActive);
        else if (state.statusFilter === 'inactive') results = results.filter((a) => !a.isActive);

        set({ admins: results, totalCount: res.data.count || 0, currentPage: pageToFetch, isLoading: false });
      } catch (err: unknown) {
        set({ error: extractErrorMessage(err, 'Failed to fetch platform admins'), isLoading: false });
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

    openDrawer: (selectedAdmin) => set({ selectedAdmin, isDrawerOpen: true }),
    closeDrawer: () => set({ isDrawerOpen: false, selectedAdmin: null }),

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
          selectedAdmin: state.selectedAdmin?.id === id ? { ...state.selectedAdmin, isActive } : state.selectedAdmin,
        }));
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, 'Failed to update administrator status'));
        return false;
      }
    },
  }))
);
