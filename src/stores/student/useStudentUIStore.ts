import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { StudentView } from '@/types/student';

interface StudentUIState {
  currentView: StudentView;
  isSidebarOpen: boolean;
  selectedCourseId: string | null;
  selectedAssignmentId: string | null;
  setCurrentView: (view: StudentView) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setSelectedCourseId: (id: string | null) => void;
  setSelectedAssignmentId: (id: string | null) => void;
}

export const useStudentUIStore = create<StudentUIState>()(
  devtools((set) => ({
    currentView: 'dashboard',
    isSidebarOpen: true,
    selectedCourseId: null,
    selectedAssignmentId: null,

    setCurrentView: (view) => set({ currentView: view }),
    toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
    setSidebarOpen: (open) => set({ isSidebarOpen: open }),
    setSelectedCourseId: (id) => set({ selectedCourseId: id }),
    setSelectedAssignmentId: (id) => set({ selectedAssignmentId: id }),
  }))
);
