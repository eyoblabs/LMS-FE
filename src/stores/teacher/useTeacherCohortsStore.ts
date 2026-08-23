import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import {
  Cohort,
  CohortPayload,
  CohortEnrollment,
  PaginatedResponse,
} from '@/types/teacher';

interface TeacherCohortsState {
  cohorts: Cohort[];
  enrollments: CohortEnrollment[];
  isLoading: boolean;
  error: string | null;
  fetchCohorts: () => Promise<void>;
  createCohort: (payload: CohortPayload) => Promise<Cohort | null>;
  updateCohort: (cohortId: string, payload: Partial<CohortPayload>) => Promise<boolean>;
  deleteCohort: (cohortId: string) => Promise<boolean>;
  cancelCohort: (cohortId: string, reason?: string) => Promise<boolean>;
  fetchEnrollments: (cohortId: string) => Promise<void>;
}

export const useTeacherCohortsStore = create<TeacherCohortsState>()(
  devtools((set) => ({
    cohorts: [],
    enrollments: [],
    isLoading: false,
    error: null,

    fetchCohorts: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<PaginatedResponse<Cohort> | Cohort[]>('/api/teacher/cohorts');
        const data = res.data;
        const list = Array.isArray(data) ? data : (data as PaginatedResponse<Cohort>)?.results || [];
        set({ cohorts: list, isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch cohorts';
        set({ error: message, isLoading: false });
      }
    },

    createCohort: async (payload) => {
      try {
        const res = await axiosInstance.post<Cohort>('/api/teacher/cohorts', payload);
        const created = res.data;
        set((state) => ({
          cohorts: created ? [created, ...state.cohorts] : state.cohorts,
          error: null,
        }));
        notifySuccess('Cohort created.');
        return created;
      } catch (err: unknown) {
        set({ error: 'Failed to create cohort' });
        notifyError(err, 'Failed to create the cohort. Please try again.');
        return null;
      }
    },

    updateCohort: async (cohortId, payload) => {
      try {
        const res = await axiosInstance.patch<Cohort>(`/api/teacher/cohorts/${cohortId}`, payload);
        const updated = res.data;
        set((state) => ({
          cohorts: state.cohorts.map((c) => (c.id === cohortId ? { ...c, ...updated } : c)),
          error: null,
        }));
        notifySuccess('Cohort updated.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to update cohort' });
        notifyError(err, 'Failed to save cohort changes. Please try again.');
        return false;
      }
    },

    deleteCohort: async (cohortId) => {
      try {
        await axiosInstance.delete(`/api/teacher/cohorts/${cohortId}`);
        set((state) => ({
          cohorts: state.cohorts.filter((c) => c.id !== cohortId),
          error: null,
        }));
        notifySuccess('Cohort deleted.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to delete cohort' });
        notifyError(err, 'Failed to delete the cohort. Please try again.');
        return false;
      }
    },

    cancelCohort: async (cohortId, reason) => {
      try {
        await axiosInstance.post(`/api/teacher/cohorts/${cohortId}/cancel`, {
          reason: reason || 'Cancelled by teacher',
        });
        set((state) => ({
          cohorts: state.cohorts.map((c) =>
            c.id === cohortId ? { ...c, isCancelled: true, cancelledReason: reason } : c
          ),
          error: null,
        }));
        notifySuccess('Cohort cancelled. Enrolled students will be notified.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to cancel cohort' });
        notifyError(err, 'Failed to cancel the cohort. Please try again.');
        return false;
      }
    },

    fetchEnrollments: async (cohortId) => {
      try {
        const res = await axiosInstance.get<CohortEnrollment[]>(`/api/teacher/cohorts/${cohortId}/enrollments`);
        set({ enrollments: Array.isArray(res.data) ? res.data : [] });
      } catch (err: unknown) {
        console.error('Failed to fetch cohort enrollments:', err);
      }
    },
  }))
);
