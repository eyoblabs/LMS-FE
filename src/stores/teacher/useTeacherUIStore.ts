import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { TeacherView, TeacherModal } from '@/types/teacher';

interface TeacherUIState {
  currentView: TeacherView;
  currentModal: TeacherModal;
  isSidebarCollapsed: boolean;
  isSidebarHoverOpen: boolean;
  isSimpleMode: boolean;
  setView: (view: TeacherView) => void;
  setModal: (modal: TeacherModal) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSidebarHoverOpen: (enabled: boolean) => void;
  toggleSimpleMode: () => void;
  setSimpleMode: (simple: boolean) => void;
}

export const useTeacherUIStore = create<TeacherUIState>()(
  persist(
    (set) => ({
      currentView: 'dashboard',
      currentModal: '',
      isSidebarCollapsed: false,
      isSidebarHoverOpen: true,
      isSimpleMode: true,

      setView: (view) => set({ currentView: view }),
      setModal: (modal) => set({ currentModal: modal }),
      toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
      setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),
      setSidebarHoverOpen: (enabled) => set({ isSidebarHoverOpen: enabled }),
      toggleSimpleMode: () => set((state) => ({ isSimpleMode: !state.isSimpleMode })),
      setSimpleMode: (isSimpleMode) => set({ isSimpleMode }),
    }),
    {
      name: 'teacher-ui-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ isSimpleMode: state.isSimpleMode }),
    }
  )
);
