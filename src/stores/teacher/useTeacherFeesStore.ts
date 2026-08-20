import { create } from 'zustand';
import { teacherApi, FeeSchedule, FeePayload } from '@/lib/api/teacherApi';

interface TeacherFeesState {
  feesByCourse: Record<string, FeeSchedule[]>;
  isLoading: boolean;
  error: string | null;
  fetchFees: (courseId: string) => Promise<void>;
  createFee: (courseId: string, payload: FeePayload) => Promise<FeeSchedule | null>;
  updateFee: (courseId: string, feeId: string, payload: Partial<FeePayload>) => Promise<boolean>;
  deleteFee: (courseId: string, feeId: string) => Promise<boolean>;
}

export const useTeacherFeesStore = create<TeacherFeesState>((set) => ({
  feesByCourse: {},
  isLoading: false,
  error: null,

  fetchFees: async (courseId) => {
    set({ isLoading: true, error: null });
    try {
      const fees = await teacherApi.getCourseFees(courseId);
      set((state) => ({
        feesByCourse: { ...state.feesByCourse, [courseId]: fees },
        isLoading: false,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch fees', isLoading: false });
    }
  },

  createFee: async (courseId, payload) => {
    try {
      const created = await teacherApi.createFee(courseId, payload);
      set((state) => ({
        feesByCourse: {
          ...state.feesByCourse,
          [courseId]: created
            ? [created, ...(state.feesByCourse[courseId] || [])]
            : state.feesByCourse[courseId] || [],
        },
        error: null,
      }));
      return created;
    } catch (err: any) {
      set({ error: err.message || 'Failed to create fee schedule' });
      return null;
    }
  },

  updateFee: async (courseId, feeId, payload) => {
    try {
      const updated = await teacherApi.updateFee(courseId, feeId, payload);
      set((state) => ({
        feesByCourse: {
          ...state.feesByCourse,
          [courseId]: (state.feesByCourse[courseId] || []).map((f) =>
            f.id === feeId ? { ...f, ...updated } : f
          ),
        },
        error: null,
      }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to update fee schedule' });
      return false;
    }
  },

  deleteFee: async (courseId, feeId) => {
    try {
      await teacherApi.deleteFee(courseId, feeId);
      set((state) => ({
        feesByCourse: {
          ...state.feesByCourse,
          [courseId]: (state.feesByCourse[courseId] || []).filter((f) => f.id !== feeId),
        },
        error: null,
      }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to delete fee schedule' });
      return false;
    }
  },
}));
