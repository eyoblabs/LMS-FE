import { create } from "zustand";
import { devtools } from "zustand/middleware";
import axiosInstance from "@/lib/axios";
import { ProgramDetail, ProgramItem } from "@/types/program";
import { DEFAULT_PROGRAMS, DEFAULT_PROGRAM_DETAIL } from "@/data/programsData";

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
    programs: DEFAULT_PROGRAMS,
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
          set({ programs: res.data.data, isLoading: false });
        } else {
          set({ programs: DEFAULT_PROGRAMS, isLoading: false });
        }
      } catch (err: unknown) {
        console.error("fetchPrograms error:", err);
        set({ programs: DEFAULT_PROGRAMS, isLoading: false });
      }
    },

    fetchProgramDetail: async (id: string) => {
      set({ isDetailLoading: true, detailError: null });
      try {
        const res = await axiosInstance.get<{ success: boolean; data: ProgramDetail }>(`/api/programs/${id}`);
        if (res.data?.success && res.data.data) {
          set({ currentProgram: res.data.data, isDetailLoading: false });
          return res.data.data;
        }
        set({ currentProgram: DEFAULT_PROGRAM_DETAIL, isDetailLoading: false });
        return DEFAULT_PROGRAM_DETAIL;
      } catch (err: unknown) {
        console.error("fetchProgramDetail error:", err);
        set({ currentProgram: DEFAULT_PROGRAM_DETAIL, isDetailLoading: false });
        return DEFAULT_PROGRAM_DETAIL;
      }
    },
  }))
);
