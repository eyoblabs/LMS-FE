import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { AdminSection, AdminSettingsTab } from "@/types/admin";

interface AdminUIState {
  currentSection: AdminSection;
  currentSubItem: string;
  currentSettingsTab: AdminSettingsTab;
  isSidebarCollapsed: boolean;
  isSimpleMode: boolean;
  isLargeText: boolean;
  searchQuery: string;
  expandedAccordions: string[];
  setSection: (section: AdminSection, subItem?: string) => void;
  setSubItem: (subItem: string) => void;
  setSettingsTab: (tab: AdminSettingsTab) => void;
  setExpandedAccordions: (ids: string[]) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSimpleMode: () => void;
  setSimpleMode: (simple: boolean) => void;
  toggleLargeText: () => void;
  setLargeText: (large: boolean) => void;
  setSearchQuery: (query: string) => void;
  toggleAccordion: (accordionId: string) => void;
}

export const useAdminUIStore = create<AdminUIState>()(
  persist(
    (set) => ({
      currentSection: "dashboard",
      currentSubItem: "",
      currentSettingsTab: "organization",
      isSidebarCollapsed: false,
      isSimpleMode: true,
      isLargeText: false,
      searchQuery: "",
      expandedAccordions: ["users"],

      setSection: (currentSection, subItem = "") => {
        const validSettingsTabs: AdminSettingsTab[] = [
          "organization",
          "languages",
          "branding",
          "security",
          "storage",
          "integrations",
          "certificates",
        ];
        let resolvedSettingsTab: AdminSettingsTab | undefined;
        if (currentSection === "settings") {
          resolvedSettingsTab = (validSettingsTabs.includes(subItem as AdminSettingsTab)
            ? subItem
            : "organization") as AdminSettingsTab;
        }

        set({
          currentSection,
          currentSubItem: subItem || (currentSection === "settings" ? "organization" : ""),
          expandedAccordions: [currentSection],
          ...(resolvedSettingsTab
            ? { currentSettingsTab: resolvedSettingsTab }
            : {}),
        });
      },

      setSubItem: (currentSubItem) =>
        set((state) => ({
          currentSubItem,
          ...(state.currentSection === "settings" && currentSubItem
            ? { currentSettingsTab: currentSubItem as AdminSettingsTab }
            : {}),
        })),

      setSettingsTab: (currentSettingsTab) =>
        set({
          currentSettingsTab,
          currentSubItem: currentSettingsTab,
        }),
      setExpandedAccordions: (ids) => set({ expandedAccordions: ids.slice(-1) }),
      toggleSidebar: () =>
        set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
      setSidebarCollapsed: (isSidebarCollapsed) => set({ isSidebarCollapsed }),
      toggleSimpleMode: () =>
        set((state) => ({ isSimpleMode: !state.isSimpleMode })),
      setSimpleMode: (isSimpleMode) => set({ isSimpleMode }),
      toggleLargeText: () =>
        set((state) => ({ isLargeText: !state.isLargeText })),
      setLargeText: (isLargeText) => set({ isLargeText }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),

      toggleAccordion: (accordionId) =>
        set((state) => ({
          expandedAccordions: state.expandedAccordions.includes(accordionId)
            ? []
            : [accordionId],
        })),
    }),
    {
      name: "admin-ui-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        isSimpleMode: state.isSimpleMode,
        isLargeText: state.isLargeText,
      }),
    }
  )
);
