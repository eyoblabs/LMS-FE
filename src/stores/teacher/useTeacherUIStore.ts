import { create } from 'zustand';
import { TeacherView, TeacherModal } from '@/types/teacher';

interface TeacherUIState {
  currentView: TeacherView;
  currentModal: TeacherModal;
  isSidebarCollapsed: boolean;
  isSidebarHoverOpen: boolean;
  setView: (view: TeacherView) => void;
  setModal: (modal: TeacherModal) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSidebarHoverOpen: (enabled: boolean) => void;
}

export const useTeacherUIStore = create<TeacherUIState>((set) => ({
  currentView: 'dashboard',
  currentModal: '',
  isSidebarCollapsed: false,
  isSidebarHoverOpen: true,

  setView: (view) => set({ currentView: view }),
  setModal: (modal) => set({ currentModal: modal }),
  toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),
  setSidebarHoverOpen: (enabled) => set({ isSidebarHoverOpen: enabled }),
}));
