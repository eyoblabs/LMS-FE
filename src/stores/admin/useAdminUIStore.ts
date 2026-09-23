import { create } from "zustand";
import { AdminSection, AdminSettingsTab } from "@/types/admin";

interface AdminUIState {
  currentSection: AdminSection;
  currentSubItem: string;
  currentSettingsTab: AdminSettingsTab;
  isSidebarCollapsed: boolean;
  searchQuery: string;
  expandedAccordions: string[];
  setSection: (section: AdminSection, subItem?: string) => void;
  setSubItem: (subItem: string) => void;
  setSettingsTab: (tab: AdminSettingsTab) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSearchQuery: (query: string) => void;
  toggleAccordion: (accordionId: string) => void;
}

export const useAdminUIStore = create<AdminUIState>((set) => ({
  currentSection: "dashboard",
  currentSubItem: "",
  currentSettingsTab: "security",
  isSidebarCollapsed: false,
  searchQuery: "",
  expandedAccordions: ["users"],

  setSection: (currentSection, subItem = "") =>
    set((state) => ({
      currentSection,
      currentSubItem: subItem,
      expandedAccordions: state.expandedAccordions.includes(currentSection)
        ? state.expandedAccordions
        : [...state.expandedAccordions, currentSection],
    })),

  setSubItem: (currentSubItem) => set({ currentSubItem }),
  setSettingsTab: (currentSettingsTab) => set({ currentSettingsTab }),
  toggleSidebar: () =>
    set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  setSidebarCollapsed: (isSidebarCollapsed) => set({ isSidebarCollapsed }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  toggleAccordion: (accordionId) =>
    set((state) => ({
      expandedAccordions: state.expandedAccordions.includes(accordionId)
        ? state.expandedAccordions.filter((id) => id !== accordionId)
        : [...state.expandedAccordions, accordionId],
    })),
}));
