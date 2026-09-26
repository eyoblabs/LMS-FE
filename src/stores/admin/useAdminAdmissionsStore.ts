import { create } from "zustand";
import {
  AdmissionApplication,
  AdmissionsStats,
  EntranceExam,
  AdmissionInterview,
  EnrollmentRecord,
  ApplicationStatus,
} from "@/types/admin/admissions";

interface AdmissionsState {
  applications: AdmissionApplication[];
  exams: EntranceExam[];
  interviews: AdmissionInterview[];
  enrollments: EnrollmentRecord[];
  stats: AdmissionsStats | null;
  isLoading: boolean;
  search: string;
  statusFilter: ApplicationStatus | "ALL";
  programFilter: string;
  viewMode: "table" | "grid";
  selectedApplication: AdmissionApplication | null;
  isDrawerOpen: boolean;
  isReviewModalOpen: boolean;

  setSearch: (search: string) => void;
  setStatusFilter: (status: ApplicationStatus | "ALL") => void;
  setProgramFilter: (program: string) => void;
  setViewMode: (mode: "table" | "grid") => void;
  setSelectedApplication: (app: AdmissionApplication | null) => void;
  setDrawerOpen: (open: boolean) => void;
  setReviewModalOpen: (open: boolean) => void;

  fetchApplications: () => Promise<void>;
  fetchExams: () => Promise<void>;
  fetchInterviews: () => Promise<void>;
  fetchEnrollments: () => Promise<void>;
  updateApplicationStatus: (id: string, status: ApplicationStatus, notes?: string) => Promise<void>;
}

export const useAdminAdmissionsStore = create<AdmissionsState>((set, get) => ({
  applications: [],
  exams: [],
  interviews: [],
  enrollments: [],
  stats: null,
  isLoading: false,
  search: "",
  statusFilter: "ALL",
  programFilter: "ALL",
  viewMode: "table",
  selectedApplication: null,
  isDrawerOpen: false,
  isReviewModalOpen: false,

  setSearch: (search) => set({ search }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setProgramFilter: (programFilter) => set({ programFilter }),
  setViewMode: (viewMode) => set({ viewMode }),
  setSelectedApplication: (selectedApplication) => set({ selectedApplication }),
  setDrawerOpen: (isDrawerOpen) => set({ isDrawerOpen }),
  setReviewModalOpen: (isReviewModalOpen) => set({ isReviewModalOpen }),

  fetchApplications: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/admissions");
      const json = await res.json();
      if (json.success) {
        set({ applications: json.data.items, stats: json.data.stats });
      }
    } catch (err) {
      console.error("Failed to fetch applications:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchExams: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/admissions/exams");
      const json = await res.json();
      if (json.success) set({ exams: json.data });
    } catch (err) {
      console.error("Failed to fetch entrance exams:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchInterviews: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/admissions/interviews");
      const json = await res.json();
      if (json.success) set({ interviews: json.data });
    } catch (err) {
      console.error("Failed to fetch interviews:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchEnrollments: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/admin/admissions/enrollment");
      const json = await res.json();
      if (json.success) set({ enrollments: json.data });
    } catch (err) {
      console.error("Failed to fetch enrollments:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  updateApplicationStatus: async (id, status, notes) => {
    try {
      const res = await fetch(`/api/admin/admissions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, notes }),
      });
      const json = await res.json();
      if (json.success) {
        await get().fetchApplications();
        if (get().selectedApplication?.id === id) {
          set({ selectedApplication: json.data });
        }
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  },
}));
