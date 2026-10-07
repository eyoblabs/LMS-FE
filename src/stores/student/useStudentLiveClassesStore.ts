import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  StudentLiveClassItem,
  LiveClassesStats,
  LiveClassTab,
} from "@/types/student";
import axiosInstance from "@/lib/axios";

const INITIAL_STATS: LiveClassesStats = {
  classesToday: 0,
  classesThisWeek: 0,
  attendancePercent: 0,
};

interface StudentLiveClassesState {
  classes: StudentLiveClassItem[];
  stats: LiveClassesStats;
  activeTab: LiveClassTab;
  isLoading: boolean;
  error: string | null;
  setActiveTab: (tab: LiveClassTab) => void;
  fetchLiveClasses: () => Promise<void>;
}

export const useStudentLiveClassesStore = create<StudentLiveClassesState>()(
  devtools((set) => ({
    classes: [],
    stats: INITIAL_STATS,
    activeTab: "upcoming",
    isLoading: false,
    error: null,

    setActiveTab: (tab: LiveClassTab) => set({ activeTab: tab }),

    fetchLiveClasses: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<{
          classes?: StudentLiveClassItem[];
          stats?: LiveClassesStats;
        }>("/api/student/live-classes");
        set({
          classes: Array.isArray(res.data?.classes) ? res.data.classes : [],
          stats: res.data?.stats ?? INITIAL_STATS,
          isLoading: false,
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to load live classes";
        set({ classes: [], stats: INITIAL_STATS, error: msg, isLoading: false });
      }
    },
  }))
);
