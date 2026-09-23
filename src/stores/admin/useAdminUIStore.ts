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
  setExpandedAccordions: (ids: string[]) => void;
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
    set({
      currentSection,
      currentSubItem: subItem,
      expandedAccordions: [currentSection],
    }),

  setSubItem: (currentSubItem) => set({ currentSubItem }),
  setSettingsTab: (currentSettingsTab) => set({ currentSettingsTab }),
  setExpandedAccordions: (ids) => set({ expandedAccordions: ids.slice(-1) }),
  toggleSidebar: () =>
    set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  setSidebarCollapsed: (isSidebarCollapsed) => set({ isSidebarCollapsed }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  toggleAccordion: (accordionId) =>
    set((state) => ({
      expandedAccordions: state.expandedAccordions.includes(accordionId)
        ? []
        : [accordionId],
    })),
}));
