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

const DEFAULT_ASSIGNMENTS: AssignmentListItemData[] = [
  {
    id: "grammar-exercises-noun-forms",
    orderNumber: 1,
    title: "Grammar exercises: Noun forms",
    statusLabel: "Due tomorrow · In progress",
  },
  {
    id: "zema-listening-reflection",
    orderNumber: 2,
    title: "Zema listening reflection",
    statusLabel: "Submitted · Awaiting grade",
  },
  {
    id: "church-history-reading-notes",
    orderNumber: 3,
    title: "Church History reading notes",
    statusLabel: "Graded · 86 / 100",
  },
];

const DEFAULT_DETAIL: StudentAssignmentDetail = {
  id: "grammar-exercises-noun-forms",
  title: "Grammar exercises: Noun forms",
  courseTitle: "Ge'ez Language — Level 1",
  instructorName: "Memhir Yohannes",
  totalPoints: 20,
  dueDate: "2026-08-20T23:59:00",
  dueLabel: "DUE TOMORROW · 11:59 PM",
  instructions:
    "Use the supplied reference sheet to identify the noun form and root pattern in each example. Submit your responses as a PDF, image, or typed document.",
  status: "In progress",
  attachment: {
    id: "att-1",
    name: "Assignment reference sheet",
    url: "#",
    fileSize: "2.4 MB",
  },
  rubric: [
    { id: "r1", title: "Correct identification", points: 10 },
    { id: "r2", title: "Root pattern reasoning", points: 6 },
    { id: "r3", title: "Clear presentation", points: 4 },
  ],
};

interface StudentAssignmentsState {
  assignments: AssignmentListItemData[];
  currentAssignment: StudentAssignmentDetail | null;
  uploadedFile: File | null;
  isSubmitting: boolean;
  isSavedDraft: boolean;
  fetchAssignments: () => Promise<void>;
  fetchAssignmentDetail: (id: string) => Promise<void>;
  setUploadedFile: (file: File | null) => void;
  saveDraft: () => void;
  submitCurrentAssignment: () => Promise<boolean>;
}

export const useStudentAssignmentsStore = create<StudentAssignmentsState>()(
  devtools((set, get) => ({
    assignments: DEFAULT_ASSIGNMENTS,
    currentAssignment: DEFAULT_DETAIL,
    uploadedFile: null,
    isSubmitting: false,
    isSavedDraft: false,

    fetchAssignments: async () => {
      try {
        const res = await axiosInstance.get("/api/student/assignments");
        if (Array.isArray(res.data) && res.data.length > 0) {
          set({ assignments: res.data });
        }
      } catch {
        // Retain standard mock data
      }
    },

    fetchAssignmentDetail: async (id: string) => {
      try {
        const res = await axiosInstance.get(`/api/student/assignments/${id}`);
        if (res.data) {
          set({ currentAssignment: res.data });
          return;
        }
      } catch {
        // Fallback matching specific or default assignment
      }
      set({
        currentAssignment: {
          ...DEFAULT_DETAIL,
          id,
          title:
            id === "zema-listening-reflection"
              ? "Zema listening reflection"
              : id === "church-history-reading-notes"
              ? "Church History reading notes"
              : DEFAULT_DETAIL.title,
        },
      });
    },

    setUploadedFile: (file) => set({ uploadedFile: file }),

    saveDraft: () => set({ isSavedDraft: true }),

    submitCurrentAssignment: async () => {
      const { currentAssignment, uploadedFile } = get();
      if (!currentAssignment) return false;
      set({ isSubmitting: true });
      try {
        const formData = new FormData();
        if (uploadedFile) formData.append("file", uploadedFile);
        await axiosInstance.post(
          `/api/student/assignments/${currentAssignment.id}/submit`,
          formData
        );
      } catch {
        // Fallback simulation
      }
      set((state) => ({
        isSubmitting: false,
        assignments: state.assignments.map((a) =>
          a.id === currentAssignment.id
            ? { ...a, statusLabel: "Submitted · Awaiting grade" }
            : a
        ),
      }));
      return true;
    },
  }))
);
