import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { isAxiosError, type AxiosError } from 'axios';
import type { DisplayCourse, PublicCourseDetail, PublicCourseItem } from '@/types/course';
import { mapToDisplayCourse } from './courseMappers';

interface PaymentParams { courseId: string; amount: number | string; provider?: string; currency?: string }
interface ApiResult { success: boolean; error?: string; checkoutUrl?: string }

interface CourseState {
  courses: DisplayCourse[]; activeCategory: string; page: number;
  hasMore: boolean; totalCount: number; isLoading: boolean; isLoadingMore: boolean;
  error: string | null; currentCourse: PublicCourseDetail | null;
  isDetailLoading: boolean; detailError: string | null;
  relatedCourses: DisplayCourse[]; isEnrolling: boolean;
  fetchCourses: (category?: string, targetPage?: number, isAppend?: boolean) => Promise<void>;
  setCategory: (category: string) => void;
  loadMore: () => Promise<void>;
  fetchCourseDetail: (courseId: string) => Promise<PublicCourseDetail | null>;
  fetchRelatedCourses: (excludeId?: string) => Promise<void>;
  enrollInCourse: (courseId: string) => Promise<ApiResult>;
  initiatePayment: (params: PaymentParams) => Promise<ApiResult>;
}

function extractApiError(err: unknown, fallback: string): string {
  if (!isAxiosError(err)) return fallback;
  const data = (err as AxiosError<Record<string, unknown>>).response?.data;
  if (!data) return err.message || fallback;
  const raw = data.error || data.detail || data.message;
  if (typeof raw === 'string') return raw;
  if (raw && typeof raw === 'object' && 'message' in raw) return String((raw as Record<string, unknown>).message);
  return err.message || fallback;
}

export const useCourseStore = create<CourseState>()(
  devtools((set, get) => ({
    courses: [], activeCategory: 'all', page: 1, hasMore: false, totalCount: 0,
    isLoading: true, isLoadingMore: false, error: null,
    currentCourse: null, isDetailLoading: true, detailError: null,
    relatedCourses: [], isEnrolling: false,

    fetchCourses: async (category = get().activeCategory, targetPage = 1, isAppend = false) => {
      set(isAppend ? { isLoadingMore: true } : { isLoading: true, error: null });
      try {
        const params: Record<string, string | number> = { page: targetPage };
        if (category && category !== 'all') params.category = category;
        const res = await axiosInstance.get('/api/courses', { params });
        const rawList: PublicCourseItem[] = Array.isArray(res.data?.results)
          ? res.data.results : Array.isArray(res.data) ? res.data : [];
        const mapped = rawList.map((c, idx) => mapToDisplayCourse(c, idx, targetPage));
        set((state) => ({
          courses: isAppend ? [...state.courses, ...mapped] : mapped,
          page: targetPage, hasMore: Boolean(res.data?.next),
          totalCount: typeof res.data?.count === 'number' ? res.data.count : mapped.length,
          isLoading: false, isLoadingMore: false, error: null,
        }));
      } catch (err: unknown) {
        set({ isLoading: false, isLoadingMore: false,
          error: err instanceof Error ? err.message : 'Unable to load course catalog.' });
      }
    },

    setCategory: (category: string) => {
      set({ activeCategory: category, courses: [], page: 1, hasMore: false });
      get().fetchCourses(category, 1, false);
    },

    loadMore: async () => {
      const { isLoadingMore, hasMore, page, activeCategory, fetchCourses } = get();
      if (isLoadingMore || !hasMore) return;
      await fetchCourses(activeCategory, page + 1, true);
    },

    fetchCourseDetail: async (courseId: string) => {
      set({ isDetailLoading: true, detailError: null });
      try {
        const res = await axiosInstance.get<PublicCourseDetail>(`/api/courses/${courseId}`);
        set({ currentCourse: res.data, isDetailLoading: false, detailError: null });
        return res.data;
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to fetch course details.';
        set({ isDetailLoading: false, detailError: msg });
        return null;
      }
    },

    fetchRelatedCourses: async (excludeId?: string) => {
      try {
        const res = await axiosInstance.get('/api/courses', { params: { page_size: 4 } });
        const rawList: PublicCourseItem[] = res.data?.results || res.data || [];
        const filtered = rawList.filter((c) => c.id !== excludeId).slice(0, 3);
        set({ relatedCourses: filtered.map((c, idx) => mapToDisplayCourse(c, idx, 1)) });
      } catch { /* Silently preserve existing */ }
    },

    enrollInCourse: async (courseId: string) => {
      set({ isEnrolling: true });
      try {
        await axiosInstance.post(`/api/courses/${courseId}/enroll`);
        const curr = get().currentCourse;
        if (curr && curr.id === courseId) set({ currentCourse: { ...curr, isEnrolled: true } });
        set({ isEnrolling: false });
        return { success: true };
      } catch (err: unknown) {
        set({ isEnrolling: false });
        return { success: false, error: extractApiError(err, 'Enrollment failed.') };
      }
    },

    initiatePayment: async (params) => {
      set({ isEnrolling: true });
      try {
        const res = await axiosInstance.post('/api/payments/initiate', {
          provider: params.provider || 'chapa', amount: Number(params.amount),
          currency: params.currency || 'ETB', course_id: params.courseId,
        });
        set({ isEnrolling: false });
        return { success: true, checkoutUrl: res.data?.checkout_url || res.data?.checkoutUrl };
      } catch (err: unknown) {
        set({ isEnrolling: false });
        return { success: false, error: extractApiError(err, 'Payment initiation failed.') };
      }
    },
  }))
);
