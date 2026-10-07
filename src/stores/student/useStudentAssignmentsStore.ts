import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { StudentAssignmentDetail } from "@/types/student";
import axiosInstance from "@/lib/axios";

export interface AssignmentListItemData {
  id: string;
  orderNumber: number;
  title: string;
  statusLabel: string;
  isCompleted?: boolean;
}

interface StudentAssignmentsState {
  assignments: AssignmentListItemData[];
  currentAssignment: StudentAssignmentDetail | null;
  uploadedFile: File | null;
  isLoading: boolean;
  isSubmitting: boolean;
  isSavedDraft: boolean;
  error: string | null;
  fetchAssignments: () => Promise<void>;
  fetchAssignmentDetail: (id: string) => Promise<void>;
  setUploadedFile: (file: File | null) => void;
  saveDraft: () => void;
  submitCurrentAssignment: () => Promise<boolean>;
}

export const useStudentAssignmentsStore = create<StudentAssignmentsState>()(
  devtools((set, get) => ({
    assignments: [],
    currentAssignment: null,
    uploadedFile: null,
    isLoading: false,
    isSubmitting: false,
    isSavedDraft: false,
    error: null,

    fetchAssignments: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get("/api/student/assignments");
        set({
          assignments: Array.isArray(res.data) ? res.data : [],
          isLoading: false,
        });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to load assignments";
        set({ assignments: [], error: msg, isLoading: false });
      }
    },

    fetchAssignmentDetail: async (id: string) => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get(`/api/student/assignments/${id}`);
        set({ currentAssignment: res.data ?? null, isLoading: false });
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to load assignment detail";
        set({ currentAssignment: null, error: msg, isLoading: false });
      }
    },

    setUploadedFile: (file) => set({ uploadedFile: file }),

    saveDraft: () => set({ isSavedDraft: true }),

    submitCurrentAssignment: async () => {
      const { currentAssignment, uploadedFile } = get();
      if (!currentAssignment) return false;
      set({ isSubmitting: true, error: null });
      try {
        const formData = new FormData();
        if (uploadedFile) formData.append("file", uploadedFile);
        const res = await axiosInstance.post(
          `/api/student/assignments/${currentAssignment.id}/submit`,
          formData
        );
        if (res.status >= 200 && res.status < 300) {
          set((state) => ({
            isSubmitting: false,
            uploadedFile: null,
            assignments: state.assignments.map((a) =>
              a.id === currentAssignment.id
                ? { ...a, statusLabel: "Submitted · Awaiting grade", isCompleted: true }
                : a
            ),
          }));
          return true;
        }
        set({ isSubmitting: false, error: "Failed to submit assignment" });
        return false;
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Submission failed";
        set({ isSubmitting: false, error: msg });
        return false;
      }
    },
  }))
);
