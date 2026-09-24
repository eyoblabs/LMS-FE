import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { AdminStudentUser, AdminStudentsPaginatedResponse } from '@/types/admin/student';

interface AdminStudentsState {
  students: AdminStudentUser[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  searchQuery: string;
  statusFilter: 'all' | 'active' | 'inactive';
  isLoading: boolean;
  error: string | null;
  selectedStudent: AdminStudentUser | null;
  isDrawerOpen: boolean;

  fetchStudents: (page?: number) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (filter: 'all' | 'active' | 'inactive') => void;
  setPage: (page: number) => void;
  openStudentDrawer: (student: AdminStudentUser) => void;
  closeStudentDrawer: () => void;
  toggleStudentStatus: (id: string, isActive: boolean) => Promise<boolean>;
}

export const useAdminStudentsStore = create<AdminStudentsState>()(
  devtools((set, get) => ({
    students: [],
    totalCount: 0,
    currentPage: 1,
    pageSize: 10,
    searchQuery: '',
    statusFilter: 'all',
    isLoading: false,
    error: null,
    selectedStudent: null,
    isDrawerOpen: false,

    fetchStudents: async (page) => {
      const state = get();
      const pageToFetch = page ?? state.currentPage;
      set({ isLoading: true, error: null });

      try {
        const params: Record<string, string | number> = {
          role: 'student',
          page: pageToFetch,
          page_size: state.pageSize,
        };

        if (state.searchQuery.trim()) {
          params.q = state.searchQuery.trim();
        }

        const res = await axiosInstance.get<AdminStudentsPaginatedResponse>('/api/admin/users', {
          params,
        });

        let results = res.data.results || [];
        if (state.statusFilter === 'active') {
          results = results.filter((s) => s.isActive);
        } else if (state.statusFilter === 'inactive') {
          results = results.filter((s) => !s.isActive);
        }

        set({
          students: results,
          totalCount: res.data.count || 0,
          currentPage: pageToFetch,
          isLoading: false,
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to fetch students';
        set({ error: msg, isLoading: false });
      }
    },

    setSearchQuery: (searchQuery) => {
      set({ searchQuery, currentPage: 1 });
      get().fetchStudents(1);
    },

    setStatusFilter: (statusFilter) => {
      set({ statusFilter, currentPage: 1 });
      get().fetchStudents(1);
    },

    setPage: (currentPage) => {
      set({ currentPage });
      get().fetchStudents(currentPage);
    },

    openStudentDrawer: (student) => {
      set({ selectedStudent: student, isDrawerOpen: true });
    },

    closeStudentDrawer: () => {
      set({ isDrawerOpen: false, selectedStudent: null });
    },

    toggleStudentStatus: async (id, isActive) => {
      try {
        await axiosInstance.patch(`/api/admin/users/${id}`, {
          is_active: isActive,
        });

        // Update local state smoothly
        set((state) => ({
          students: state.students.map((s) =>
            s.id === id ? { ...s, isActive } : s
          ),
          selectedStudent:
            state.selectedStudent?.id === id
              ? { ...state.selectedStudent, isActive }
              : state.selectedStudent,
        }));

        return true;
      } catch (err: unknown) {
        console.error('Failed to toggle student status:', err);
        return false;
      }
    },
  }))
);
