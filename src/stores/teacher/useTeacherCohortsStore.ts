import { create } from 'zustand';
import {
  teacherApi,
  Cohort,
  CohortPayload,
  CohortEnrollment,
} from '@/lib/api/teacherApi';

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

export const useTeacherCohortsStore = create<TeacherCohortsState>((set) => ({
  cohorts: [],
  enrollments: [],
  isLoading: false,
  error: null,

  fetchCohorts: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await teacherApi.getCohorts();
      set({ cohorts: data.results || data || [], isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch cohorts', isLoading: false });
    }
  },

  createCohort: async (payload) => {
    try {
      const created = await teacherApi.createCohort(payload);
      set((state) => ({
        cohorts: created ? [created, ...state.cohorts] : state.cohorts,
        error: null,
      }));
      return created;
    } catch (err: any) {
      set({ error: err.message || 'Failed to create cohort' });
      return null;
    }
  },

  updateCohort: async (cohortId, payload) => {
    try {
      const updated = await teacherApi.updateCohort(cohortId, payload);
      set((state) => ({
        cohorts: state.cohorts.map((c) => (c.id === cohortId ? { ...c, ...updated } : c)),
        error: null,
      }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to update cohort' });
      return false;
    }
  },

  deleteCohort: async (cohortId) => {
    try {
      await teacherApi.deleteCohort(cohortId);
      set((state) => ({ cohorts: state.cohorts.filter((c) => c.id !== cohortId), error: null }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to delete cohort' });
      return false;
    }
  },

  cancelCohort: async (cohortId, reason) => {
    try {
      await teacherApi.cancelCohort(cohortId, reason);
      set((state) => ({
        cohorts: state.cohorts.map((c) => (c.id === cohortId ? { ...c, isCancelled: true } : c)),
        error: null,
      }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to cancel cohort' });
      return false;
    }
  },

  fetchEnrollments: async (cohortId) => {
    set({ isLoading: true, error: null });
    try {
      const enrollments = await teacherApi.getCohortEnrollments(cohortId);
      set({ enrollments, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch enrollments', isLoading: false });
    }
  },
}));
