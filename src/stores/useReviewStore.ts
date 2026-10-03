import { create } from "zustand";
import { devtools } from "zustand/middleware";
import axiosInstance from "@/lib/axios";
import { ReviewDistribution, ReviewItem, ReviewListResponse, ReviewSubmitPayload } from "@/types/review";

const DEFAULT_DISTRIBUTION: ReviewDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

interface ReviewState {
  reviews: ReviewItem[];
  userReview: ReviewItem | null;
  averageRating: number;
  totalReviews: number;
  distribution: ReviewDistribution;
  page: number;
  totalPages: number;
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
  fetchReviews: (id: string, isProgram?: boolean, page?: number) => Promise<void>;
  fetchUserReview: (id: string, isProgram?: boolean) => Promise<ReviewItem | null>;
  submitReview: (id: string, payload: ReviewSubmitPayload, isProgram?: boolean) => Promise<{ success: boolean; error?: string }>;
  deleteReview: (id: string, isProgram?: boolean) => Promise<{ success: boolean; error?: string }>;
}

export const useReviewStore = create<ReviewState>()(
  devtools((set, get) => ({
    reviews: [],
    userReview: null,
    averageRating: 0,
    totalReviews: 0,
    distribution: DEFAULT_DISTRIBUTION,
    page: 1,
    totalPages: 1,
    isLoading: false,
    isSubmitting: false,
    error: null,

    fetchReviews: async (id: string, isProgram = false, page = 1) => {
      set({ isLoading: true, error: null });
      try {
        const basePath = isProgram ? `/api/programs/${id}/reviews` : `/api/courses/${id}/reviews`;
        const res = await axiosInstance.get<ReviewListResponse>(basePath, { params: { page, page_size: 15 } });
        const list = Array.isArray(res.data?.data) ? res.data.data : [];
        const meta = res.data?.meta || { total: list.length, averageRating: 0, ratingDistribution: DEFAULT_DISTRIBUTION };
        const pagination = res.data?.pagination || { page: 1, limit: 15, totalPages: 1 };
        const total = meta.total ?? list.length;
        const avg = total > 0 ? (meta.averageRating ?? 0) : 0;

        set({
          reviews: list,
          totalReviews: total,
          averageRating: avg,
          distribution: meta.ratingDistribution || DEFAULT_DISTRIBUTION,
          page: pagination.page,
          totalPages: pagination.totalPages,
          isLoading: false,
        });
      } catch (err: unknown) {
        console.error("fetchReviews error:", err);
        set({ isLoading: false, error: "Failed to load reviews" });
      }
    },

    fetchUserReview: async (id: string, isProgram = false) => {
      try {
        const basePath = isProgram ? `/api/programs/${id}/reviews/me` : `/api/courses/${id}/reviews/me`;
        const res = await axiosInstance.get<ReviewItem>(basePath);
        if (res.data?.id) {
          set({ userReview: res.data });
          return res.data;
        }
        set({ userReview: null });
        return null;
      } catch {
        set({ userReview: null });
        return null;
      }
    },

    submitReview: async (id: string, payload: ReviewSubmitPayload, isProgram = false) => {
      set({ isSubmitting: true, error: null });
      try {
        const basePath = isProgram ? `/api/programs/${id}/reviews` : `/api/courses/${id}/reviews`;
        const res = await axiosInstance.post<ReviewItem>(basePath, payload);
        const newReview = res.data;

        set((state) => {
          const filtered = state.reviews.filter((r) => r.id !== newReview.id);
          return {
            userReview: newReview,
            reviews: [newReview, ...filtered],
            isSubmitting: false,
          };
        });

        await get().fetchReviews(id, isProgram, 1);
        return { success: true };
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to submit review";
        set({ isSubmitting: false, error: message });
        return { success: false, error: message };
      }
    },

    deleteReview: async (id: string, isProgram = false) => {
      set({ isSubmitting: true });
      try {
        const basePath = isProgram ? `/api/programs/${id}/reviews/me` : `/api/courses/${id}/reviews/me`;
        await axiosInstance.delete(basePath);
        set((state) => ({
          userReview: null,
          reviews: state.reviews.filter((r) => r.id !== state.userReview?.id),
          isSubmitting: false,
        }));
        await get().fetchReviews(id, isProgram, 1);
        return { success: true };
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Failed to delete review";
        set({ isSubmitting: false });
        return { success: false, error: message };
      }
    },
  }))
);
