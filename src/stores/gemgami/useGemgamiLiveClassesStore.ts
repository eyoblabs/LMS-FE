import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import {
  GemgamiLiveClassFilter,
  GemgamiLiveClassItem,
  LiveClassesResponse,
  LiveClassesSummaryCounts,
} from "@/types/gemgami/liveClasses";

interface GemgamiLiveClassesState {
  items: GemgamiLiveClassItem[];
  isLoading: boolean;
  filter: GemgamiLiveClassFilter;
  searchQuery: string;
  counts: LiveClassesSummaryCounts;
  activeDecisionModal: { item: GemgamiLiveClassItem; mode: "approve" | "reject" } | null;
  activeDetailsModal: GemgamiLiveClassItem | null;
  isSubmitting: boolean;

  fetchLiveClasses: () => Promise<void>;
  setFilter: (filter: GemgamiLiveClassFilter) => void;
  setSearchQuery: (query: string) => void;
  openDecisionModal: (item: GemgamiLiveClassItem, mode: "approve" | "reject") => void;
  closeDecisionModal: () => void;
  openDetailsModal: (item: GemgamiLiveClassItem) => void;
  closeDetailsModal: () => void;
  submitDecision: (id: string, action: "approve" | "reject", notes?: string) => Promise<boolean>;
}

export const useGemgamiLiveClassesStore = create<GemgamiLiveClassesState>((set, get) => ({
  items: [],
  isLoading: true,
  filter: "all",
  searchQuery: "",
  counts: { all: 0, pending: 0, live: 0, upcoming: 0, approved: 0 },
  activeDecisionModal: null,
  activeDetailsModal: null,
  isSubmitting: false,

  fetchLiveClasses: async () => {
    set({ isLoading: true });
    try {
      const { filter, searchQuery } = get();
      const res = await axiosInstance.get<LiveClassesResponse>("/api/gemgami/live-classes", {
        params: { filter, search: searchQuery },
      });
      set({
        items: res.data.results || [],
        counts: res.data.counts || { all: 0, pending: 0, live: 0, upcoming: 0, approved: 0 },
      });
    } catch {
      // Fallback
    } finally {
      set({ isLoading: false });
    }
  },

  setFilter: (filter) => {
    set({ filter });
    get().fetchLiveClasses();
  },

  setSearchQuery: (searchQuery) => {
    set({ searchQuery });
    get().fetchLiveClasses();
  },

  openDecisionModal: (item, mode) => {
    set({ activeDecisionModal: { item, mode } });
  },

  closeDecisionModal: () => {
    set({ activeDecisionModal: null });
  },

  openDetailsModal: (item) => {
    set({ activeDetailsModal: item });
  },

  closeDetailsModal: () => {
    set({ activeDetailsModal: null });
  },

  submitDecision: async (id, action, notes) => {
    set({ isSubmitting: true });
    try {
      await axiosInstance.post(`/api/gemgami/live-classes/${id}/action`, {
        action,
        notes,
      });

      // Optimistic update
      set((state) => {
        const nextStatus = action === "approve" ? "approved" : "rejected";
        const updated = state.items.map((x) =>
          x.id === id
            ? {
                ...x,
                status: nextStatus as "approved" | "rejected",
                committeeNotes: notes || x.committeeNotes,
                reviewedAt: new Date().toISOString(),
              }
            : x
        );
        return {
          items: updated,
          counts: {
            ...state.counts,
            pending: Math.max(0, state.counts.pending - 1),
            approved: action === "approve" ? state.counts.approved + 1 : state.counts.approved,
          },
        };
      });

      get().closeDecisionModal();
      return true;
    } catch {
      return false;
    } finally {
      set({ isSubmitting: false });
    }
  },
}));
