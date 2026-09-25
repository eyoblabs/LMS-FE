import { create } from "zustand";
import { devtools } from "zustand/middleware";
import axiosInstance from "@/lib/axios";
import { toast } from "sonner";
import { extractErrorMessage } from "@/lib/utils";
import {
  AcademicCourseType,
  CourseTypeStats,
  CreateCourseTypePayload,
  UpdateCourseTypePayload,
  CourseTypesApiResponse,
  CourseDeliveryMode,
} from "@/types/admin/courseType";

interface AdminCourseTypesState {
  courseTypes: AcademicCourseType[];
  stats: CourseTypeStats | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  deliveryFilter: "All" | CourseDeliveryMode;
  viewMode: "grid" | "table";
  selectedCourseType: AcademicCourseType | null;
  isDrawerOpen: boolean;
  isFormOpen: boolean;
  editingCourseType: AcademicCourseType | null;

  fetchCourseTypes: () => Promise<void>;
  createCourseType: (payload: CreateCourseTypePayload) => Promise<boolean>;
  updateCourseType: (id: string, payload: UpdateCourseTypePayload) => Promise<boolean>;
  deleteCourseType: (id: string) => Promise<boolean>;
  openDrawer: (t: AcademicCourseType) => void;
  closeDrawer: () => void;
  openForm: (t?: AcademicCourseType) => void;
  closeForm: () => void;
  setSearchQuery: (q: string) => void;
  setDeliveryFilter: (f: "All" | CourseDeliveryMode) => void;
  setViewMode: (v: "grid" | "table") => void;
}

export const useAdminCourseTypesStore = create<AdminCourseTypesState>()(
  devtools((set) => ({
    courseTypes: [],
    stats: null,
    isLoading: false,
    error: null,
    searchQuery: "",
    deliveryFilter: "All",
    viewMode: "grid",
    selectedCourseType: null,
    isDrawerOpen: false,
    isFormOpen: false,
    editingCourseType: null,

    fetchCourseTypes: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<CourseTypesApiResponse>("/api/admin/academics/course-types");
        set({ courseTypes: res.data.courseTypes || [], stats: res.data.stats || null, isLoading: false });
      } catch (err: unknown) {
        set({ error: extractErrorMessage(err, "Failed to load course types"), isLoading: false });
      }
    },

    createCourseType: async (payload) => {
      try {
        const res = await axiosInstance.post<AcademicCourseType>("/api/admin/academics/course-types", payload);
        toast.success(`Course type "${payload.name}" created successfully`);
        set((s) => ({ courseTypes: [...s.courseTypes, res.data], isFormOpen: false, editingCourseType: null }));
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, "Failed to create course type"));
        return false;
      }
    },

    updateCourseType: async (id, payload) => {
      try {
        set((s) => ({
          courseTypes: s.courseTypes.map((t) =>
            t.id === id ? { ...t, ...payload, updatedAt: new Date().toISOString().split("T")[0] } : t
          ),
          isFormOpen: false,
          editingCourseType: null,
        }));
        toast.success("Course type updated successfully");
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, "Failed to update course type"));
        return false;
      }
    },

    deleteCourseType: async (id) => {
      set((s) => ({
        courseTypes: s.courseTypes.filter((t) => t.id !== id),
        selectedCourseType: s.selectedCourseType?.id === id ? null : s.selectedCourseType,
        isDrawerOpen: s.selectedCourseType?.id === id ? false : s.isDrawerOpen,
      }));
      toast.success("Course type removed");
      return true;
    },

    openDrawer: (t) => set({ selectedCourseType: t, isDrawerOpen: true }),
    closeDrawer: () => set({ isDrawerOpen: false, selectedCourseType: null }),
    openForm: (t) => set({ editingCourseType: t || null, isFormOpen: true }),
    closeForm: () => set({ isFormOpen: false, editingCourseType: null }),
    setSearchQuery: (searchQuery) => set({ searchQuery }),
    setDeliveryFilter: (deliveryFilter) => set({ deliveryFilter }),
    setViewMode: (viewMode) => set({ viewMode }),
  }))
);
