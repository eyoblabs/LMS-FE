import { create } from "zustand";
import axiosInstance from "@/lib/axios";
import { CurriculumModule, CurriculumStats, CurriculumStatus } from "@/types/admin/academics";

interface AdminCurriculumState {
  modules: CurriculumModule[];
  stats: CurriculumStats | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  programFilter: string;
  yearFilter: number | "All";
  statusFilter: CurriculumStatus | "All";
  viewMode: "grid" | "table";
  selectedModule: CurriculumModule | null;
  isDrawerOpen: boolean;
  isFormOpen: boolean;
  editingModule: CurriculumModule | null;

  fetchCurriculum: () => Promise<void>;
  createModule: (mod: Omit<CurriculumModule, "id" | "updatedAt">) => void;
  updateModule: (id: string, mod: Partial<CurriculumModule>) => void;
  deleteModule: (id: string) => void;
  openDrawer: (mod: CurriculumModule) => void;
  closeDrawer: () => void;
  openForm: (mod?: CurriculumModule) => void;
  closeForm: () => void;
  setSearchQuery: (query: string) => void;
  setProgramFilter: (program: string) => void;
  setYearFilter: (year: number | "All") => void;
  setStatusFilter: (status: CurriculumStatus | "All") => void;
  setViewMode: (mode: "grid" | "table") => void;
}

export const useAdminCurriculumStore = create<AdminCurriculumState>((set) => ({
  modules: [],
  stats: null,
  isLoading: true,
  error: null,
  searchQuery: "",
  programFilter: "All",
  yearFilter: "All",
  statusFilter: "All",
  viewMode: "grid",
  selectedModule: null,
  isDrawerOpen: false,
  isFormOpen: false,
  editingModule: null,

  fetchCurriculum: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await axiosInstance.get<{ modules: CurriculumModule[]; stats: CurriculumStats }>(
        "/api/admin/academics/curriculum"
      );
      set({
        modules: res.data.modules || [],
        stats: res.data.stats || null,
        isLoading: false,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to load curriculum data";
      set({ error: message, isLoading: false });
    }
  },

  createModule: (data) => {
    const newMod: CurriculumModule = {
      ...data,
      id: `curr-${Date.now()}`,
      updatedAt: new Date().toISOString().split("T")[0],
    };
    set((state) => ({
      modules: [newMod, ...state.modules],
      stats: state.stats
        ? {
            ...state.stats,
            totalModules: state.stats.totalModules + 1,
            activeModules: data.status === "Active" ? state.stats.activeModules + 1 : state.stats.activeModules,
            totalCreditHours: state.stats.totalCreditHours + data.credits,
            totalLessons: state.stats.totalLessons + data.totalLessons,
          }
        : null,
      isFormOpen: false,
      editingModule: null,
    }));
  },

  updateModule: (id, updates) => {
    set((state) => ({
      modules: state.modules.map((m) =>
        m.id === id ? { ...m, ...updates, updatedAt: new Date().toISOString().split("T")[0] } : m
      ),
      isFormOpen: false,
      editingModule: null,
      selectedModule:
        state.selectedModule?.id === id
          ? { ...state.selectedModule, ...updates, updatedAt: new Date().toISOString().split("T")[0] }
          : state.selectedModule,
    }));
  },

  deleteModule: (id) => {
    set((state) => ({
      modules: state.modules.filter((m) => m.id !== id),
      stats: state.stats ? { ...state.stats, totalModules: Math.max(0, state.stats.totalModules - 1) } : null,
      isDrawerOpen: state.selectedModule?.id === id ? false : state.isDrawerOpen,
      selectedModule: state.selectedModule?.id === id ? null : state.selectedModule,
    }));
  },

  openDrawer: (mod) => set({ selectedModule: mod, isDrawerOpen: true }),
  closeDrawer: () => set({ isDrawerOpen: false, selectedModule: null }),
  openForm: (mod) => set({ editingModule: mod || null, isFormOpen: true }),
  closeForm: () => set({ isFormOpen: false, editingModule: null }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setProgramFilter: (programFilter) => set({ programFilter }),
  setYearFilter: (yearFilter) => set({ yearFilter }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setViewMode: (viewMode) => set({ viewMode }),
}));
