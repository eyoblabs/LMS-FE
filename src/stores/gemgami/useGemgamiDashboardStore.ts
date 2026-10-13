import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import { GemgamiDashboardData } from "@/types/gemgami/dashboard";

interface GemgamiDashboardState {
  data: GemgamiDashboardData | null;
  isLoading: boolean;
  error: string | null;
  fetchDashboard: () => Promise<void>;
  refreshDashboard: () => Promise<void>;
}

const DEFAULT_DASHBOARD: GemgamiDashboardData = {
  stats: {
    pendingCount: 0,
    underReviewCount: 0,
    approvedToday: 0,
    rejectedToday: 0,
    urgentCount: 0,
    totalReviewed: 0,
    teacherRequests: 0,
    submittedToday: 0,
  },
  urgentItems: [],
  todaySubmissions: [],
  liveClassRequests: [],
  activity: [],
};

export const useGemgamiDashboardStore = create<GemgamiDashboardState>((set) => ({
  data: DEFAULT_DASHBOARD,
  isLoading: false,
  error: null,

  fetchDashboard: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await axiosInstance.get<GemgamiDashboardData>("/api/gemgami/dashboard");
      set({ data: res.data, isLoading: false });
    } catch (err: unknown) {
      console.error("Failed to fetch Gemgami dashboard data:", err);
      set({
        error: "Failed to load dashboard data. Using offline metrics.",
        isLoading: false,
      });
    }
  },

  refreshDashboard: async () => {
    try {
      const res = await axiosInstance.get<GemgamiDashboardData>("/api/gemgami/dashboard");
      set({ data: res.data });
    } catch (err: unknown) {
      console.error("Failed to refresh Gemgami dashboard:", err);
    }
  },
}));
