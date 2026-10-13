import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import { ReviewItemDetail, DoctrinalCriteria } from "@/types/gemgami/review";

export type ReviewTabKey = "overview" | "manuscript" | "media" | "curriculum";

interface GemgamiReviewState {
  item: ReviewItemDetail | null;
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
  activeTab: ReviewTabKey;
  criteria: DoctrinalCriteria;

  setActiveTab: (tab: ReviewTabKey) => void;
  toggleCriterion: (key: keyof DoctrinalCriteria) => void;
  allCriteriaMet: () => boolean;
  fetchReviewItem: (id: string) => Promise<void>;
  submitReview: (id: string, status: "approved" | "rejected", notes: string) => Promise<boolean>;
}

const DEFAULT_CRITERIA: DoctrinalCriteria = {
  christology: false,
  patristics: false,
  liturgy: false,
  moral: false,
};

export const useGemgamiReviewStore = create<GemgamiReviewState>((set, get) => ({
  item: null,
  isLoading: false,
  isSubmitting: false,
  error: null,
  activeTab: "overview",
  criteria: DEFAULT_CRITERIA,

  setActiveTab: (activeTab) => set({ activeTab }),

  toggleCriterion: (key) =>
    set((state) => ({
      criteria: {
        ...state.criteria,
        [key]: !state.criteria[key],
      },
    })),

  allCriteriaMet: () => {
    const { criteria } = get();
    return criteria.christology && criteria.patristics && criteria.liturgy && criteria.moral;
  },

  fetchReviewItem: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const res = await axiosInstance.get<ReviewItemDetail>(`/api/gemgami/queue/${id}`);
      set({
        item: res.data,
        isLoading: false,
        // If already approved, check all criteria by default
        criteria: res.data.status === "approved"
          ? { christology: true, patristics: true, liturgy: true, moral: true }
          : DEFAULT_CRITERIA,
      });
    } catch (err: unknown) {
      console.error("Failed to load review item:", err);
      set({
        error: "Failed to load submission details",
        isLoading: false,
      });
    }
  },

  submitReview: async (id: string, status: "approved" | "rejected", notes: string) => {
    set({ isSubmitting: true, error: null });
    try {
      await axiosInstance.post(`/api/gemgami/queue/${id}/review`, {
        status,
        review_notes: notes,
      });
      set({ isSubmitting: false });
      // Re-fetch item to reflect updated state & digital signature
      await get().fetchReviewItem(id);
      return true;
    } catch (err: unknown) {
      console.error("Failed to submit review decision:", err);
      set({
        isSubmitting: false,
        error: "Failed to submit decision",
      });
      return false;
    }
  },
}));
