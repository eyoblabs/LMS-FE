"use client";

import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import { TeacherApplicant } from "@/types/gemgami/teachers";
import { useGemgamiUIStore } from "./useGemgamiUIStore";

interface TeachersStoreState {
  applicants: TeacherApplicant[];
  isLoading: boolean;
  isActionLoading: boolean;
  error: string | null;
  searchQuery: string;

  setSearchQuery: (query: string) => void;
  fetchApplicants: () => Promise<void>;
  approveTeacher: (id: string) => Promise<boolean>;
  rejectTeacher: (id: string, reason: string) => Promise<boolean>;
}

export const useGemgamiTeachersStore = create<TeachersStoreState>()((set, get) => ({
  applicants: [],
  isLoading: false,
  isActionLoading: false,
  error: null,
  searchQuery: "",

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  fetchApplicants: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await axiosInstance.get<{ results: TeacherApplicant[] }>("/api/gemgami/teachers");
      set({ applicants: res.data?.results ?? [] });
    } catch (err: unknown) {
      console.error("Failed to fetch teacher applicants:", err);
      set({ error: "Failed to load teacher applications" });
    } finally {
      set({ isLoading: false });
    }
  },

  approveTeacher: async (id: string) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.post(`/api/gemgami/teachers/${id}/approve`);
      set({
        applicants: get().applicants.filter((a) => a.id !== id),
      });
      useGemgamiUIStore.getState().fetchBadges();
      return true;
    } catch (err: unknown) {
      console.error("Failed to approve teacher:", err);
      return false;
    } finally {
      set({ isActionLoading: false });
    }
  },

  rejectTeacher: async (id: string, reason: string) => {
    set({ isActionLoading: true });
    try {
      await axiosInstance.post(`/api/gemgami/teachers/${id}/reject`, {
        rejectionReason: reason,
      });
      set({
        applicants: get().applicants.filter((a) => a.id !== id),
      });
      useGemgamiUIStore.getState().fetchBadges();
      return true;
    } catch (err: unknown) {
      console.error("Failed to reject teacher:", err);
      return false;
    } finally {
      set({ isActionLoading: false });
    }
  },
}));
