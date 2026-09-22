import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { StudentDashboardData } from '@/types/student/dashboard';

interface StudentDashboardState {
  data: StudentDashboardData | null;
  isLoading: boolean;
  hasLoaded: boolean;
  error: string | null;
  searchQuery: string;
  isSidebarOpen: boolean;
  isSidebarCollapsed: boolean;
  setSearchQuery: (query: string) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapsed: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  fetchDashboardData: () => Promise<void>;
  clearError: () => void;
}

export const useStudentDashboardStore = create<StudentDashboardState>()(
  devtools((set) => ({
    data: null,
    isLoading: false,
    hasLoaded: false,
    error: null,
    searchQuery: '',
    isSidebarOpen: false,
    isSidebarCollapsed: false,

    setSearchQuery: (query) => set({ searchQuery: query }),
    toggleSidebar: () => set((s) => ({ isSidebarOpen: !s.isSidebarOpen })),
    setSidebarOpen: (open) => set({ isSidebarOpen: open }),
    toggleSidebarCollapsed: () => set((s) => ({ isSidebarCollapsed: !s.isSidebarCollapsed })),
    setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),
    clearError: () => set({ error: null }),

    fetchDashboardData: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<StudentDashboardData>('/api/student/dashboard');
        if (res.data && typeof res.data === 'object') {
          set({ data: res.data, isLoading: false, hasLoaded: true });
        } else {
          set({ isLoading: false, hasLoaded: true });
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to load dashboard';
        set({ error: msg, isLoading: false, hasLoaded: true });
      }
    },
  }))
);