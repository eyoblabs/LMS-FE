import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import { WorkflowCardItem, WorkflowStage } from "@/types/gemgami/workflow";
import { ModerationContentType, ReviewQueueItem } from "@/types/gemgami/queue";

interface WorkflowResponse {
  count: number;
  results: ReviewQueueItem[];
}

interface GemgamiWorkflowState {
  items: WorkflowCardItem[];
  selectedCategory: ModerationContentType;
  isLoading: boolean;
  error: string | null;

  setCategory: (category: ModerationContentType) => void;
  fetchWorkflow: () => Promise<void>;
  getItemsByStage: (stage: WorkflowStage) => WorkflowCardItem[];
  moveItemStage: (id: string, newStage: WorkflowStage) => Promise<boolean>;
}

function normalizeStage(status: string): WorkflowStage {
  const s = status.toLowerCase();
  if (s === "under_review" || s === "in_review" || s === "under-review") return "under_review";
  if (s === "needs_revision" || s === "needs-revision" || s === "revision") return "needs_revision";
  if (s === "approved") return "approved";
  if (s === "rejected") return "rejected";
  if (s === "scheduled") return "scheduled";
  if (s === "published") return "published";
  return "pending";
}

export const useGemgamiWorkflowStore = create<GemgamiWorkflowState>((set, get) => ({
  items: [],
  selectedCategory: "all",
  isLoading: false,
  error: null,

  setCategory: (selectedCategory) => {
    set({ selectedCategory });
    get().fetchWorkflow();
  },

  fetchWorkflow: async () => {
    set({ isLoading: true, error: null });
    const { selectedCategory } = get();

    try {
      const params: Record<string, string> = { ordering: "-created_at" };
      if (selectedCategory !== "all") params.type = selectedCategory;

      const res = await axiosInstance.get<WorkflowResponse>("/api/gemgami/queue", { params });

      const mapped: WorkflowCardItem[] = res.data.results.map((item) => ({
        id: item.id,
        title: item.title,
        category: item.category,
        contentTypeName: item.contentTypeName,
        status: normalizeStage(item.status),
        requesterName: item.requesterName,
        reviewerName: item.reviewerName,
        authorAvatar: item.authorAvatar,
        createdAt: item.createdAt,
        isUrgent: item.isUrgent,
      }));

      set({ items: mapped, isLoading: false });
    } catch (err: unknown) {
      console.error("Failed to load workflow items:", err);
      set({ error: "Failed to load workflow items", isLoading: false });
    }
  },

  getItemsByStage: (stage) => {
    const { items } = get();
    return items.filter((item) => item.status === stage);
  },

  moveItemStage: async (id: string, newStage: WorkflowStage) => {
    try {
      if (newStage === "under_review") {
        await axiosInstance.post(`/api/gemgami/queue/${id}/start-review`);
      } else if (newStage === "approved" || newStage === "rejected") {
        await axiosInstance.post(`/api/gemgami/queue/${id}/review`, {
          status: newStage,
          review_notes: `Stage updated to ${newStage}`,
        });
      }

      set((state) => ({
        items: state.items.map((it) => (it.id === id ? { ...it, status: newStage } : it)),
      }));
      return true;
    } catch (err: unknown) {
      console.error("Failed to transition workflow stage:", err);
      return false;
    }
  },
}));
