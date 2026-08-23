import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { FeeSchedule, FeePayload } from '@/types/teacher';

interface TeacherFeesState {
  feesByCourse: Record<string, FeeSchedule[]>;
  isLoading: boolean;
  error: string | null;
  fetchFees: (courseId: string) => Promise<void>;
  createFee: (courseId: string, payload: FeePayload) => Promise<FeeSchedule | null>;
  updateFee: (courseId: string, feeId: string, payload: Partial<FeePayload>) => Promise<boolean>;
  deleteFee: (courseId: string, feeId: string) => Promise<boolean>;
}

export const useTeacherFeesStore = create<TeacherFeesState>()(
  devtools((set) => ({
    feesByCourse: {},
    isLoading: false,
    error: null,

    fetchFees: async (courseId) => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<FeeSchedule[]>(`/api/teacher/courses/${courseId}/fees`);
        set((state) => ({
          feesByCourse: { ...state.feesByCourse, [courseId]: Array.isArray(res.data) ? res.data : [] },
          isLoading: false,
        }));
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch fees';
        set({ error: message, isLoading: false });
      }
    },

    createFee: async (courseId, payload) => {
      try {
        const res = await axiosInstance.post<FeeSchedule>(`/api/teacher/courses/${courseId}/fees`, payload);
        const created = res.data;
        set((state) => ({
          feesByCourse: {
            ...state.feesByCourse,
            [courseId]: created
              ? [created, ...(state.feesByCourse[courseId] || [])]
              : state.feesByCourse[courseId] || [],
          },
          error: null,
        }));
        notifySuccess('Fee schedule added.');
        return created;
      } catch (err: unknown) {
        set({ error: 'Failed to create fee schedule' });
        notifyError(err, 'Failed to add the fee schedule. Please try again.');
        return null;
      }
    },

    updateFee: async (courseId, feeId, payload) => {
      try {
        const res = await axiosInstance.patch<FeeSchedule>(
          `/api/teacher/courses/${courseId}/fees/${feeId}`,
          payload
        );
        const updated = res.data;
        set((state) => ({
          feesByCourse: {
            ...state.feesByCourse,
            [courseId]: (state.feesByCourse[courseId] || []).map((f) =>
              f.id === feeId ? { ...f, ...updated } : f
            ),
          },
          error: null,
        }));
        notifySuccess('Fee schedule updated.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to update fee' });
        notifyError(err, 'Failed to update the fee schedule. Please try again.');
        return false;
      }
    },

    deleteFee: async (courseId, feeId) => {
      try {
        await axiosInstance.delete(`/api/teacher/courses/${courseId}/fees/${feeId}`);
        set((state) => ({
          feesByCourse: {
            ...state.feesByCourse,
            [courseId]: (state.feesByCourse[courseId] || []).filter((f) => f.id !== feeId),
          },
          error: null,
        }));
        notifySuccess('Fee schedule removed.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to delete fee' });
        notifyError(err, 'Failed to remove the fee schedule. Please try again.');
        return false;
      }
    },
  }))
);
