import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import {
  AuditTrailItem,
  AuditTrailResponse,
  GemgamiAnalyticsData,
} from "@/types/gemgami/analytics";

interface GemgamiAnalyticsState {
  analytics: GemgamiAnalyticsData | null;
  isLoadingAnalytics: boolean;
  auditItems: AuditTrailItem[];
  isLoadingAudit: boolean;
  auditActionFilter: string;
  auditSearchQuery: string;

  fetchAnalytics: (range?: string) => Promise<void>;
  fetchAuditTrail: () => Promise<void>;
  setAuditActionFilter: (action: string) => void;
  setAuditSearchQuery: (query: string) => void;
}

export const useGemgamiAnalyticsStore = create<GemgamiAnalyticsState>((set, get) => ({
  analytics: null,
  isLoadingAnalytics: true,
  auditItems: [],
  isLoadingAudit: true,
  auditActionFilter: "all",
  auditSearchQuery: "",

  fetchAnalytics: async (range = "7d") => {
    set({ isLoadingAnalytics: true });
    try {
      const res = await axiosInstance.get<GemgamiAnalyticsData>("/api/gemgami/analytics", {
        params: { range },
      });
      set({ analytics: res.data });
    } catch {
      // Fallback
    } finally {
      set({ isLoadingAnalytics: false });
    }
  },

  fetchAuditTrail: async () => {
    set({ isLoadingAudit: true });
    try {
      const { auditActionFilter, auditSearchQuery } = get();
      const res = await axiosInstance.get<AuditTrailResponse>("/api/gemgami/audit", {
        params: { action: auditActionFilter, search: auditSearchQuery },
      });
      set({ auditItems: res.data.results || [] });
    } catch {
      // Fallback
    } finally {
      set({ isLoadingAudit: false });
    }
  },

  setAuditActionFilter: (action) => {
    set({ auditActionFilter: action });
    get().fetchAuditTrail();
  },

  setAuditSearchQuery: (query) => {
    set({ auditSearchQuery: query });
    get().fetchAuditTrail();
  },
}));
