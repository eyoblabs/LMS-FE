import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { AdminTeacherUser, AdminTeachersPaginatedResponse } from '@/types/admin/teacher';

interface AdminTeachersState {
  teachers: AdminTeacherUser[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  searchQuery: string;
  statusFilter: 'all' | 'active' | 'inactive' | 'pending';
  isLoading: boolean;
  error: string | null;
  selectedTeacher: AdminTeacherUser | null;
  isDrawerOpen: boolean;

  fetchTeachers: (page?: number) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (filter: 'all' | 'active' | 'inactive' | 'pending') => void;
  setPage: (page: number) => void;
  openTeacherDrawer: (teacher: AdminTeacherUser) => void;
  closeTeacherDrawer: () => void;
  toggleTeacherStatus: (id: string, isActive: boolean) => Promise<boolean>;
  approveTeacher: (id: string, isApproved: boolean) => Promise<boolean>;
}

export const useAdminTeachersStore = create<AdminTeachersState>()(
  devtools((set, get) => ({
    teachers: [],
    totalCount: 0,
    currentPage: 1,
    pageSize: 10,
    searchQuery: '',
    statusFilter: 'all',
    isLoading: false,
    error: null,
    selectedTeacher: null,
    isDrawerOpen: false,

    fetchTeachers: async (page) => {
      const state = get();
      const pageToFetch = page ?? state.currentPage;
      set({ isLoading: true, error: null });

      try {
        const params: Record<string, string | number> = {
          role: 'teacher',
          page: pageToFetch,
          page_size: state.pageSize,
        };

        if (state.searchQuery.trim()) {
          params.q = state.searchQuery.trim();
        }

        const res = await axiosInstance.get<AdminTeachersPaginatedResponse>('/api/admin/users', {
          params,
        });

        let results = res.data.results || [];
        if (state.statusFilter === 'active') {
          results = results.filter((t) => t.isActive);
        } else if (state.statusFilter === 'inactive') {
          results = results.filter((t) => !t.isActive);
        } else if (state.statusFilter === 'pending') {
          results = results.filter((t) => !t.isApprovedTeacher);
        }

        set({
          teachers: results,
          totalCount: res.data.count || 0,
          currentPage: pageToFetch,
          isLoading: false,
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to fetch teachers';
        set({ error: msg, isLoading: false });
      }
    },

    setSearchQuery: (searchQuery) => {
      set({ searchQuery, currentPage: 1 });
      get().fetchTeachers(1);
    },

    setStatusFilter: (statusFilter) => {
      set({ statusFilter, currentPage: 1 });
      get().fetchTeachers(1);
    },

    setPage: (currentPage) => {
      set({ currentPage });
      get().fetchTeachers(currentPage);
    },

    openTeacherDrawer: (teacher) => {
      set({ selectedTeacher: teacher, isDrawerOpen: true });
    },

    closeTeacherDrawer: () => {
      set({ isDrawerOpen: false, selectedTeacher: null });
    },

    toggleTeacherStatus: async (id, isActive) => {
      try {
        await axiosInstance.patch(`/api/admin/users/${id}`, { is_active: isActive });
        set((state) => ({
          teachers: state.teachers.map((t) => (t.id === id ? { ...t, isActive } : t)),
          selectedTeacher: state.selectedTeacher?.id === id ? { ...state.selectedTeacher, isActive } : state.selectedTeacher,
        }));
        return true;
      } catch (err: unknown) {
        console.error('Failed to toggle teacher status:', err);
        return false;
      }
    },

    approveTeacher: async (id, isApproved) => {
      try {
        await axiosInstance.patch(`/api/admin/users/${id}`, { is_approved_teacher: isApproved });
        set((state) => ({
          teachers: state.teachers.map((t) => (t.id === id ? { ...t, isApprovedTeacher: isApproved } : t)),
          selectedTeacher: state.selectedTeacher?.id === id ? { ...state.selectedTeacher, isApprovedTeacher: isApproved } : state.selectedTeacher,
        }));
        return true;
      } catch (err: unknown) {
        console.error('Failed to approve teacher:', err);
        return false;
      }
    },
  }))
);
