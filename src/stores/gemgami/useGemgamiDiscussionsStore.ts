import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import {
  DiscussionFilter,
  DiscussionItem,
  DiscussionsResponse,
  ModerationAction,
} from "@/types/gemgami/discussions";

interface GemgamiDiscussionsState {
  discussions: DiscussionItem[];
  isLoading: boolean;
  filter: DiscussionFilter;
  searchQuery: string;
  counts: {
    all: number;
    reported: number;
    locked: number;
    underReview: number;
    resolved: number;
  };
  activeDialog: { item: DiscussionItem; action: ModerationAction } | null;
  isSubmittingAction: boolean;

  fetchDiscussions: () => Promise<void>;
  setFilter: (filter: DiscussionFilter) => void;
  setSearchQuery: (query: string) => void;
  openActionDialog: (item: DiscussionItem, action: ModerationAction) => void;
  closeActionDialog: () => void;
  executeAction: (id: string, action: ModerationAction, notes: string) => Promise<boolean>;
}

export const useGemgamiDiscussionsStore = create<GemgamiDiscussionsState>((set, get) => ({
  discussions: [],
  isLoading: true,
  filter: "all",
  searchQuery: "",
  counts: { all: 0, reported: 0, locked: 0, underReview: 0, resolved: 0 },
  activeDialog: null,
  isSubmittingAction: false,

  fetchDiscussions: async () => {
    set({ isLoading: true });
    try {
      const { filter, searchQuery } = get();
      const res = await axiosInstance.get<DiscussionsResponse>("/api/gemgami/discussions", {
        params: { filter, search: searchQuery },
      });
      set({
        discussions: res.data.results || [],
        counts: res.data.counts || { all: 0, reported: 0, locked: 0, underReview: 0, resolved: 0 },
      });
    } catch {
      // Fallback state
    } finally {
      set({ isLoading: false });
    }
  },

  setFilter: (filter) => {
    set({ filter });
    get().fetchDiscussions();
  },

  setSearchQuery: (searchQuery) => {
    set({ searchQuery });
    get().fetchDiscussions();
  },

  openActionDialog: (item, action) => {
    set({ activeDialog: { item, action } });
  },

  closeActionDialog: () => {
    set({ activeDialog: null });
  },

  executeAction: async (id, action, notes) => {
    set({ isSubmittingAction: true });
    try {
      await axiosInstance.post(`/api/gemgami/discussions/${id}/action`, {
        action,
        notes,
      });

      // Optimistic local state update
      set((state) => {
        if (action === "delete") {
          return {
            discussions: state.discussions.filter((d) => d.id !== id),
            counts: { ...state.counts, all: Math.max(0, state.counts.all - 1) },
          };
        }

        const updated = state.discussions.map((d) => {
          if (d.id !== id) return d;
          if (action === "lock") return { ...d, status: "locked" as const, moderationNotes: notes };
          if (action === "unlock") return { ...d, status: "active" as const, moderationNotes: notes };
          if (action === "pin") return { ...d, isPinned: true };
          if (action === "unpin") return { ...d, isPinned: false };
          if (action === "dismiss") return { ...d, status: "active" as const, reportCount: 0, flags: [] };
          if (action === "resolve") return { ...d, status: "resolved" as const, moderationNotes: notes };
          return d;
        });

        return { discussions: updated };
      });

      get().closeActionDialog();
      return true;
    } catch {
      return false;
    } finally {
      set({ isSubmittingAction: false });
    }
  },
}));
