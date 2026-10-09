import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { isAxiosError, type AxiosError } from 'axios';
import type { DisplayCourse, PublicCourseDetail, PublicCourseItem } from '@/types/course';
import { mapToDisplayCourse } from './courseMappers';

interface PaymentParams { courseId: string; amount: number | string; provider?: string; currency?: string; email?: string }
interface ApiResult { success: boolean; error?: string; checkoutUrl?: string }

interface CourseState {
  courses: DisplayCourse[]; activeCategory: string; page: number; pageSize: number;
  hasMore: boolean; totalCount: number; isLoading: boolean; isLoadingMore: boolean;
  error: string | null; currentCourse: PublicCourseDetail | null;
  isDetailLoading: boolean; detailError: string | null;
  relatedCourses: DisplayCourse[]; isEnrolling: boolean;
  enrolledCourseIds: string[];
  fetchCourses: (category?: string, targetPage?: number, isAppend?: boolean, targetPageSize?: number) => Promise<void>;
  setCategory: (category: string) => void;
  setPage: (page: number) => Promise<void>;
  loadMore: () => Promise<void>;
  fetchCourseDetail: (courseId: string) => Promise<PublicCourseDetail | null>;
  fetchRelatedCourses: (excludeId?: string) => Promise<void>;
  fetchEnrolledCourses: () => Promise<void>;
  enrollInCourse: (courseId: string) => Promise<ApiResult>;
  initiatePayment: (params: PaymentParams) => Promise<ApiResult>;
  verifyPayment: (params: { paymentId?: string | null; txRef?: string | null }) => Promise<ApiResult>;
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
    courses: [], activeCategory: 'all', page: 1, pageSize: 8, hasMore: false, totalCount: 0,
    isLoading: true, isLoadingMore: false, error: null,
    currentCourse: null, isDetailLoading: true, detailError: null,
    relatedCourses: [], isEnrolling: false,
    enrolledCourseIds: [],

    fetchCourses: async (category = get().activeCategory, targetPage = 1, isAppend = false, targetPageSize = get().pageSize || 8) => {
      set(isAppend ? { isLoadingMore: true } : { isLoading: true, error: null });
      try {
        const params: Record<string, string | number> = { page: targetPage, page_size: targetPageSize };
        if (category && category !== 'all') params.category = category;
        const res = await axiosInstance.get('/api/courses', { params });
        const isBackendPaginated = Array.isArray(res.data?.results);
        const rawList: PublicCourseItem[] = isBackendPaginated
          ? res.data.results
          : Array.isArray(res.data) ? res.data : [];
        const totalCount = typeof res.data?.count === 'number'
          ? res.data.count
          : Array.isArray(res.data) ? res.data.length : rawList.length;
        const mapped = rawList.map((c, idx) => mapToDisplayCourse(c, idx, targetPage));
        const displayList = isBackendPaginated
          ? mapped
          : mapped.slice((targetPage - 1) * targetPageSize, targetPage * targetPageSize);

        set((state) => ({
          courses: isAppend ? [...state.courses, ...displayList] : displayList,
          page: targetPage,
          pageSize: targetPageSize,
          hasMore: Boolean(res.data?.next) || (targetPage * targetPageSize < totalCount),
          totalCount,
          isLoading: false,
          isLoadingMore: false,
          error: null,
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

    setPage: async (newPage: number) => {
      await get().fetchCourses(get().activeCategory, newPage, false);
    },

    loadMore: async () => {
      const { isLoadingMore, hasMore, page, activeCategory, fetchCourses } = get();
      if (isLoadingMore || !hasMore) return;
      await fetchCourses(activeCategory, page + 1, true);
    },

    fetchCourseDetail: async (courseId: string) => {
      set({ isDetailLoading: true, detailError: null });
      try {
        const res = await axiosInstance.get<PublicCourseDetail & { is_enrolled?: boolean }>(`/api/courses/${courseId}`);
        const isEnrolled = Boolean(
          res.data.isEnrolled ||
          res.data.is_enrolled ||
          get().enrolledCourseIds.includes(courseId)
        );
        const courseData: PublicCourseDetail = { ...res.data, isEnrolled };
        set({ currentCourse: courseData, isDetailLoading: false, detailError: null });
        return courseData;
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

    fetchEnrolledCourses: async () => {
      try {
        const res = await axiosInstance.get('/api/student/courses');
        const enrollments = res.data?.enrollments;
        if (Array.isArray(enrollments)) {
          const ids = enrollments
            .map((e: { course?: { id?: string }; id?: string }) => e.course?.id ?? e.id)
            .filter(Boolean) as string[];
          set({ enrolledCourseIds: ids });
          const curr = get().currentCourse;
          if (curr && ids.includes(curr.id)) {
            set({ currentCourse: { ...curr, isEnrolled: true } });
          }
        }
      } catch {
        /* Silently ignore for guest / unauthenticated users */
      }
    },

    enrollInCourse: async (courseId: string) => {
      set({ isEnrolling: true });
      try {
        await axiosInstance.post(`/api/courses/${courseId}/enroll`);
        const curr = get().currentCourse;
        const currentEnrolled = get().enrolledCourseIds;
        set({
          enrolledCourseIds: currentEnrolled.includes(courseId) ? currentEnrolled : [...currentEnrolled, courseId],
          currentCourse: curr && curr.id === courseId ? { ...curr, isEnrolled: true } : curr,
          isEnrolling: false,
        });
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
          provider: params.provider || 'chapa',
          amount: Number(params.amount),
          currency: params.currency || 'ETB',
          course_id: params.courseId,
          ...(params.email ? { email: params.email } : {}),
          // Additional fields Chapa may require
          return_url: `${typeof window !== 'undefined' ? window.location.origin : ''}/payments/success`,
          cancel_url: `${typeof window !== 'undefined' ? window.location.origin : ''}/payments/cancel`,
        });
        set({ isEnrolling: false });
        return { success: true, checkoutUrl: res.data?.checkout_url || res.data?.checkoutUrl };
      } catch (err: unknown) {
        set({ isEnrolling: false });
        console.error('Payment initiation error:', err);
        return { success: false, error: extractApiError(err, 'Payment initiation failed.') };
      }
    },

    verifyPayment: async ({ paymentId, txRef }) => {
      try {
        const res = await axiosInstance.post('/api/payments/verify', {
          payment_id: paymentId,
          tx_ref: txRef,
        });
        if (res.data?.success) {
          return { success: true };
        }
        return { success: false, error: res.data?.error || 'Your payment could not be confirmed yet. Please try again.' };
      } catch (err: unknown) {
        return { success: false, error: extractApiError(err, 'Could not reach the payment service. Please try again.') };
      }
    },
  }))
);
