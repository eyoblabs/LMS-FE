import { create } from "zustand";
import { devtools } from "zustand/middleware";
import axiosInstance from "@/lib/axios";
import { toast } from "sonner";
import { extractErrorMessage } from "@/lib/utils";
import {
  AcademicCategory,
  CategoryStats,
  CreateCategoryPayload,
  UpdateCategoryPayload,
  CategoriesApiResponse,
} from "@/types/admin/category";

interface AdminCategoriesState {
  categories: AcademicCategory[];
  stats: CategoryStats | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: "All" | "Active" | "Inactive";
  viewMode: "grid" | "table";
  selectedCategory: AcademicCategory | null;
  isDrawerOpen: boolean;
  isFormOpen: boolean;
  editingCategory: AcademicCategory | null;

  fetchCategories: () => Promise<void>;
  createCategory: (payload: CreateCategoryPayload) => Promise<boolean>;
  updateCategory: (id: string, payload: UpdateCategoryPayload) => Promise<boolean>;
  deleteCategory: (id: string) => Promise<boolean>;
  openDrawer: (cat: AcademicCategory) => void;
  closeDrawer: () => void;
  openForm: (cat?: AcademicCategory) => void;
  closeForm: () => void;
  setSearchQuery: (q: string) => void;
  setStatusFilter: (f: "All" | "Active" | "Inactive") => void;
  setViewMode: (v: "grid" | "table") => void;
}

export const useAdminCategoriesStore = create<AdminCategoriesState>()(
  devtools((set) => ({
    categories: [],
    stats: null,
    isLoading: false,
    error: null,
    searchQuery: "",
    statusFilter: "All",
    viewMode: "grid",
    selectedCategory: null,
    isDrawerOpen: false,
    isFormOpen: false,
    editingCategory: null,

    fetchCategories: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<CategoriesApiResponse>("/api/admin/academics/categories");
        set({ categories: res.data.categories || [], stats: res.data.stats || null, isLoading: false });
      } catch (err: unknown) {
        const msg = extractErrorMessage(err, "Failed to fetch categories");
        set({ error: msg, isLoading: false });
      }
    },

    createCategory: async (payload) => {
      try {
        const res = await axiosInstance.post<AcademicCategory>("/api/admin/academics/categories", payload);
        toast.success(`Category "${payload.name}" created successfully`);
        set((s) => ({ categories: [...s.categories, res.data], isFormOpen: false, editingCategory: null }));
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, "Failed to create category"));
        return false;
      }
    },

    updateCategory: async (id, payload) => {
      try {
        set((s) => ({
          categories: s.categories.map((c) => (c.id === id ? { ...c, ...payload, updatedAt: new Date().toISOString().split("T")[0] } : c)),
          isFormOpen: false,
          editingCategory: null,
        }));
        toast.success("Category updated successfully");
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, "Failed to update category"));
        return false;
      }
    },

    deleteCategory: async (id) => {
      set((s) => ({
        categories: s.categories.filter((c) => c.id !== id),
        selectedCategory: s.selectedCategory?.id === id ? null : s.selectedCategory,
        isDrawerOpen: s.selectedCategory?.id === id ? false : s.isDrawerOpen,
      }));
      toast.success("Category deleted");
      return true;
    },

    openDrawer: (cat) => set({ selectedCategory: cat, isDrawerOpen: true }),
    closeDrawer: () => set({ isDrawerOpen: false, selectedCategory: null }),
    openForm: (cat) => set({ editingCategory: cat || null, isFormOpen: true }),
    closeForm: () => set({ isFormOpen: false, editingCategory: null }),
    setSearchQuery: (searchQuery) => set({ searchQuery }),
    setStatusFilter: (statusFilter) => set({ statusFilter }),
    setViewMode: (viewMode) => set({ viewMode }),
  }))
);
