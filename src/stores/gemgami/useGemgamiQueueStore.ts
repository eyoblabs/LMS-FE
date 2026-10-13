import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import {
  ReviewQueueItem,
  ReviewQueueCounts,
  ModerationContentType,
} from "@/types/gemgami/queue";

interface QueueResponse {
  count: number;
  results: ReviewQueueItem[];
}

interface GemgamiQueueState {
  items: ReviewQueueItem[];
  totalCount: number;
  counts: ReviewQueueCounts;
  selectedCategory: ModerationContentType;
  selectedStatus: string;
  searchQuery: string;
  ordering: string;
  isLoading: boolean;
  isClaiming: boolean;
  error: string | null;

  setCategory: (category: ModerationContentType) => void;
  setStatus: (status: string) => void;
  setSearch: (query: string) => void;
  setOrdering: (ordering: string) => void;
  fetchQueue: () => Promise<void>;
  fetchCounts: () => Promise<void>;
  claimItem: (id: string) => Promise<boolean>;
}

const DEFAULT_COUNTS: ReviewQueueCounts = {
  all: 0,
  pending: 0,
  under_review: 0,
  course: 0,
  lesson: 0,
  module: 0,
  assignment: 0,
  quiz: 0,
  manuscript: 0,
};

export const useGemgamiQueueStore = create<GemgamiQueueState>((set, get) => ({
  items: [],
  totalCount: 0,
  counts: DEFAULT_COUNTS,
  selectedCategory: "all",
  selectedStatus: "all",
  searchQuery: "",
  ordering: "-created_at",
  isLoading: false,
  isClaiming: false,
  error: null,

  setCategory: (selectedCategory) => {
    set({ selectedCategory });
    get().fetchQueue();
  },

  setStatus: (selectedStatus) => {
    set({ selectedStatus });
    get().fetchQueue();
  },

  setSearch: (searchQuery) => {
    set({ searchQuery });
    get().fetchQueue();
  },

  setOrdering: (ordering) => {
    set({ ordering });
    get().fetchQueue();
  },

  fetchQueue: async () => {
    set({ isLoading: true, error: null });
    const { selectedCategory, selectedStatus, searchQuery, ordering } = get();

    try {
      const params: Record<string, string> = { ordering };
      if (selectedCategory !== "all") params.type = selectedCategory;
      if (selectedStatus !== "all") params.status = selectedStatus;
      if (searchQuery.trim()) params.search = searchQuery.trim();

      const res = await axiosInstance.get<QueueResponse>("/api/gemgami/queue", { params });
      set({
        items: res.data.results,
        totalCount: res.data.count,
        isLoading: false,
      });
    } catch (err: unknown) {
      console.error("Failed to fetch review queue:", err);
      set({ error: "Failed to load review queue items", isLoading: false });
    }
  },

  fetchCounts: async () => {
    try {
      const res = await axiosInstance.get<ReviewQueueCounts>("/api/gemgami/queue/counts");
      set({ counts: res.data });
    } catch (err: unknown) {
      console.error("Failed to fetch review queue counts:", err);
    }
  },

  claimItem: async (id: string) => {
    set({ isClaiming: true });
    try {
      await axiosInstance.post(`/api/gemgami/queue/${id}/start-review`);
      set({ isClaiming: false });
      get().fetchQueue();
      get().fetchCounts();
      return true;
    } catch (err: unknown) {
      console.error("Failed to claim item:", err);
      set({ isClaiming: false });
      return false;
    }
  },
}));
