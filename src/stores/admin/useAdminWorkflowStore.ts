import { create } from "zustand";
import { WorkflowItem, GemgamiWorkloadItem, WorkflowNotificationLog } from "@/types/admin/workflow";

interface AdminWorkflowState {
  workflows: WorkflowItem[];
  reviewers: GemgamiWorkloadItem[];
  notifications: WorkflowNotificationLog[];
  isLoading: boolean;
  error: string | null;
  fetchWorkflowData: (subItem?: string) => Promise<void>;
  advanceWorkflowStage: (id: string, nextStage: WorkflowItem["currentStage"]) => void;
}

export const useAdminWorkflowStore = create<AdminWorkflowState>((set) => ({
  workflows: [],
  reviewers: [],
  notifications: [],
  isLoading: false,
  error: null,

  fetchWorkflowData: async (subItem = "pipeline") => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch(`/api/admin/workflow?subItem=${encodeURIComponent(subItem)}`);
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "Failed to load workflow data");

      if (subItem === "gemgami-assignment") set({ reviewers: json.data || [] });
      else if (subItem === "student-notification") set({ notifications: json.data || [] });
      else set({ workflows: json.data || [] });
    } catch (err: unknown) {
      set({ error: err instanceof Error ? err.message : "Failed to load workflows" });
    } finally {
      set({ isLoading: false });
    }
  },

  advanceWorkflowStage: (id, nextStage) => {
    set((state) => ({
      workflows: state.workflows.map((w) => (w.id === id ? { ...w, currentStage: nextStage } : w)),
    }));
  },
}));
