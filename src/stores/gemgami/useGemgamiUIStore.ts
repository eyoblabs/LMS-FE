"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import axiosInstance from "@/lib/axios";
import { GemgamiBadgeCounts } from "@/types/gemgami/badges";

interface GemgamiUIState {
  isSidebarCollapsed: boolean;
  isMobileSidebarOpen: boolean;
  isLargeText: boolean;
  badges: GemgamiBadgeCounts;
  isLoadingBadges: boolean;
  toggleSidebarCollapsed: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleLargeText: () => void;
  setLargeText: (large: boolean) => void;
  setMobileSidebarOpen: (open: boolean) => void;
  setNotificationsBadge: (count: number) => void;
  fetchBadges: () => Promise<void>;
}

const DEFAULT_BADGES: GemgamiBadgeCounts = {
  reviewQueue: 0,
  liveClasses: 0,
  discussions: 0,
  teacherVerification: 0,
  notifications: 0,
};

export const useGemgamiUIStore = create<GemgamiUIState>()(
  persist(
    (set) => ({
      isSidebarCollapsed: false,
      isMobileSidebarOpen: false,
      isLargeText: false,
      badges: DEFAULT_BADGES,
      isLoadingBadges: false,

      toggleSidebarCollapsed: () =>
        set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),

      setSidebarCollapsed: (isSidebarCollapsed) =>
        set({ isSidebarCollapsed }),

      toggleLargeText: () =>
        set((state) => ({ isLargeText: !state.isLargeText })),

      setLargeText: (isLargeText) => set({ isLargeText }),

      setMobileSidebarOpen: (isMobileSidebarOpen) =>
        set({ isMobileSidebarOpen }),

      setNotificationsBadge: (count) =>
        set((state) => ({
          badges: {
            ...state.badges,
            notifications: Math.max(0, count),
          },
        })),

      fetchBadges: async () => {
        set({ isLoadingBadges: true });
        try {
          const res = await axiosInstance.get<GemgamiBadgeCounts>("/api/gemgami/badges");
          if (res.data) {
            set({ badges: res.data });
          }
        } catch (err: unknown) {
          console.error("Failed to fetch gemgami badges:", err);
        } finally {
          set({ isLoadingBadges: false });
        }
      },
    }),
    {
      name: "gemgami-ui-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        isSidebarCollapsed: state.isSidebarCollapsed,
        isLargeText: state.isLargeText,
      }),
    }
  )
);
