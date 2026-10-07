import { create } from "zustand";
import { devtools } from "zustand/middleware";
import axiosInstance from "@/lib/axios";
import { ProgramDetail, ProgramItem } from "@/types/program";

interface ProgramState {
  programs: ProgramItem[];
  currentProgram: ProgramDetail | null;
  isLoading: boolean;
  isDetailLoading: boolean;
  error: string | null;
  detailError: string | null;
  fetchPrograms: () => Promise<void>;
  fetchProgramDetail: (id: string) => Promise<ProgramDetail | null>;
}

export const useProgramStore = create<ProgramState>()(
  devtools((set) => ({
    programs: [],
    currentProgram: null,
    isLoading: false,
    isDetailLoading: false,
    error: null,
    detailError: null,

    fetchPrograms: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<{ success: boolean; data: ProgramItem[] }>("/api/programs");
        if (res.data?.success && Array.isArray(res.data.data)) {
          set({ programs: res.data.data, isLoading: false, error: null });
        } else {
          set({ programs: [], isLoading: false, error: "Failed to load programs" });
        }
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to load programs";
        set({ programs: [], isLoading: false, error: msg });
      }
    },

    fetchProgramDetail: async (id: string) => {
      set({ isDetailLoading: true, detailError: null });
      try {
        const res = await axiosInstance.get<{ success: boolean; data: ProgramDetail }>(`/api/programs/${id}`);
        if (res.data?.success && res.data.data) {
          set({ currentProgram: res.data.data, isDetailLoading: false, detailError: null });
          return res.data.data;
        }
        set({ currentProgram: null, isDetailLoading: false, detailError: "Program not found" });
        return null;
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Failed to load program detail";
        set({ currentProgram: null, isDetailLoading: false, detailError: msg });
        return null;
      }
    },
  }))
);
