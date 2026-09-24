import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import { AcademicProgram, ProgramStats, ProgramType, ProgramStatus } from "@/types/admin/academics";

interface AdminProgramsState {
  programs: AcademicProgram[];
  stats: ProgramStats | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  typeFilter: ProgramType | "All";
  statusFilter: ProgramStatus | "All";
  viewMode: "grid" | "table";
  selectedProgram: AcademicProgram | null;
  isDrawerOpen: boolean;
  isFormOpen: boolean;
  editingProgram: AcademicProgram | null;

  fetchPrograms: () => Promise<void>;
  createProgram: (prog: Omit<AcademicProgram, "id" | "createdAt" | "updatedAt">) => void;
  updateProgram: (id: string, prog: Partial<AcademicProgram>) => void;
  deleteProgram: (id: string) => void;
  openDrawer: (prog: AcademicProgram) => void;
  closeDrawer: () => void;
  openForm: (prog?: AcademicProgram) => void;
  closeForm: () => void;
  setSearchQuery: (query: string) => void;
  setTypeFilter: (t: ProgramType | "All") => void;
  setStatusFilter: (s: ProgramStatus | "All") => void;
  setViewMode: (m: "grid" | "table") => void;
}

export const useAdminProgramsStore = create<AdminProgramsState>((set) => ({
  programs: [],
  stats: null,
  isLoading: false,
  error: null,
  searchQuery: "",
  typeFilter: "All",
  statusFilter: "All",
  viewMode: "grid",
  selectedProgram: null,
  isDrawerOpen: false,
  isFormOpen: false,
  editingProgram: null,

  fetchPrograms: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await axiosInstance.get<{ programs: AcademicProgram[]; stats: ProgramStats }>(
        "/api/admin/academics/programs"
      );
      set({
        programs: res.data.programs || [],
        stats: res.data.stats || null,
        isLoading: false,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to load academic programs";
      set({ error: msg, isLoading: false });
    }
  },

  createProgram: (prog) => {
    const today = new Date().toISOString().split("T")[0];
    const newProg: AcademicProgram = {
      ...prog,
      id: `prog-${Date.now()}`,
      createdAt: today,
      updatedAt: today,
    };
    set((state) => {
      const next = [newProg, ...state.programs];
      const stats: ProgramStats = {
        totalPrograms: next.length,
        activePrograms: next.filter((p) => p.status === "Active").length,
        totalEnrollments: next.reduce((acc, p) => acc + p.enrolledStudents, 0),
        totalCourses: next.reduce((acc, p) => acc + p.courseCount, 0),
        traditionalTracks: next.filter((p) => p.type === "long_term").length,
      };
      return { programs: next, stats, isFormOpen: false, editingProgram: null };
    });
  },

  updateProgram: (id, updates) => {
    const today = new Date().toISOString().split("T")[0];
    set((state) => {
      const next = state.programs.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: today } : p));
      return { programs: next, isFormOpen: false, editingProgram: null };
    });
  },

  deleteProgram: (id) => {
    set((state) => {
      const next = state.programs.filter((p) => p.id !== id);
      return { programs: next };
    });
  },

  openDrawer: (prog) => set({ selectedProgram: prog, isDrawerOpen: true }),
  closeDrawer: () => set({ selectedProgram: null, isDrawerOpen: false }),
  openForm: (prog) => set({ editingProgram: prog || null, isFormOpen: true }),
  closeForm: () => set({ editingProgram: null, isFormOpen: false }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setTypeFilter: (typeFilter) => set({ typeFilter }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setViewMode: (viewMode) => set({ viewMode }),
}));
