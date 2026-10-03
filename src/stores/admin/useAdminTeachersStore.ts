import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { toast } from 'sonner';
import { extractErrorMessage } from '@/lib/utils';
import { AdminTeacherUser, AdminTeachersPaginatedResponse } from '@/types/admin/teacher';

interface AdminTeachersState {
  teachers: AdminTeacherUser[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  searchQuery: string;
  statusFilter: 'all' | 'active' | 'inactive' | 'pending' | 'ai_pending';
  isLoading: boolean;
  error: string | null;
  selectedTeacher: AdminTeacherUser | null;
  isDrawerOpen: boolean;
  isInviteOpen: boolean;

  fetchTeachers: (page?: number) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (filter: 'all' | 'active' | 'inactive' | 'pending' | 'ai_pending') => void;
  setPage: (page: number) => void;
  openTeacherDrawer: (teacher: AdminTeacherUser) => void;
  closeTeacherDrawer: () => void;
  openInvite: () => void;
  closeInvite: () => void;
  toggleTeacherStatus: (id: string, isActive: boolean) => Promise<boolean>;
  approveTeacher: (id: string, isApproved: boolean) => Promise<boolean>;
  approveTeacherAi: (id: string, isAiApproved: boolean) => Promise<boolean>;
  inviteTeacher: (payload: { name: string; email: string; phone?: string; ordinationTitle?: string; subjectsTaught?: string[] }) => Promise<boolean>;
}

export const useAdminTeachersStore = create<AdminTeachersState>()(
  devtools((set, get) => ({
    teachers: [],
    totalCount: 0,
    currentPage: 1,
    pageSize: 10,
    searchQuery: '',
    statusFilter: 'all',
    isLoading: false,
    error: null,
    selectedTeacher: null,
    isDrawerOpen: false,
    isInviteOpen: false,

    openInvite: () => set({ isInviteOpen: true }),
    closeInvite: () => set({ isInviteOpen: false }),

    inviteTeacher: async (payload) => {
      try {
        await axiosInstance.post('/api/admin/users', { ...payload, role: 'teacher', is_approved_teacher: true, temp_password_provided: true });
        toast.success(`Teacher invitation sent to ${payload.email}`);
        get().closeInvite();
        await get().fetchTeachers(1);
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, 'Failed to send teacher invitation'));
        return false;
      }
    },

    fetchTeachers: async (page) => {
      const state = get();
      const pageToFetch = page ?? state.currentPage;
      set({ isLoading: true, error: null });

      try {
        const params: Record<string, string | number> = { role: 'teacher', page: pageToFetch, page_size: state.pageSize };
        if (state.searchQuery.trim()) params.q = state.searchQuery.trim();
        if (state.statusFilter === 'active') params.is_active = 'true';
        else if (state.statusFilter === 'inactive') params.is_active = 'false';
        else if (state.statusFilter === 'pending') params.is_approved_teacher = 'false';
        else if (state.statusFilter === 'ai_pending') params.ai_pending = 'true';

        const res = await axiosInstance.get<AdminTeachersPaginatedResponse>('/api/admin/users', { params });
        let results = res.data.results || [];
        if (state.statusFilter === 'active') results = results.filter((t) => t.isActive);
        else if (state.statusFilter === 'inactive') results = results.filter((t) => !t.isActive);
        else if (state.statusFilter === 'pending') results = results.filter((t) => !t.isApprovedTeacher);
        else if (state.statusFilter === 'ai_pending') results = results.filter((t) => Boolean(t.aiAccessRequestedAt) && !t.isAiApproved);

        set({ teachers: results, totalCount: res.data.count || 0, currentPage: pageToFetch, isLoading: false });
      } catch (err: unknown) {
        set({ error: extractErrorMessage(err, 'Failed to fetch teachers'), isLoading: false });
      }
    },

    setSearchQuery: (searchQuery) => {
      set({ searchQuery, currentPage: 1 });
      get().fetchTeachers(1);
    },

    setStatusFilter: (statusFilter) => {
      set({ statusFilter, currentPage: 1 });
      get().fetchTeachers(1);
    },

    setPage: (currentPage) => {
      set({ currentPage });
      get().fetchTeachers(currentPage);
    },

    openTeacherDrawer: (teacher) => set({ selectedTeacher: teacher, isDrawerOpen: true }),
    closeTeacherDrawer: () => set({ isDrawerOpen: false, selectedTeacher: null }),

    toggleTeacherStatus: async (id, isActive) => {
      try {
        await axiosInstance.patch(`/api/admin/users/${id}`, { is_active: isActive });
        set((state) => ({
          teachers: state.teachers.map((t) => (t.id === id ? { ...t, isActive } : t)),
          selectedTeacher: state.selectedTeacher?.id === id ? { ...state.selectedTeacher, isActive } : state.selectedTeacher,
        }));
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, 'Failed to update teacher status'));
        return false;
      }
    },

    approveTeacher: async (id, isApproved) => {
      try {
        await axiosInstance.patch(`/api/admin/users/${id}`, { is_approved_teacher: isApproved });
        toast.success(isApproved ? 'Teacher accreditation approved' : 'Teacher accreditation revoked');
        set((state) => ({
          teachers: state.teachers.map((t) => (t.id === id ? { ...t, isApprovedTeacher: isApproved } : t)),
          selectedTeacher: state.selectedTeacher?.id === id ? { ...state.selectedTeacher, isApprovedTeacher: isApproved } : state.selectedTeacher,
        }));
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, 'Failed to update teacher approval'));
        return false;
      }
    },

    approveTeacherAi: async (id, isAiApproved) => {
      try {
        await axiosInstance.patch(`/api/admin/users/${id}`, { is_ai_approved: isAiApproved });
        toast.success(
          isAiApproved
            ? 'Full AI Suite unlocked (RAG Documents, Quizzes, Lesson Blueprints, Birana OCR, Voice TTS & Co-Pilot)'
            : 'Full AI Suite access revoked'
        );
        set((state) => ({
          teachers: state.teachers.map((t) =>
            t.id === id ? { ...t, isAiApproved, aiAccessRequestedAt: isAiApproved ? t.aiAccessRequestedAt : null } : t
          ),
          selectedTeacher:
            state.selectedTeacher?.id === id
              ? { ...state.selectedTeacher, isAiApproved, aiAccessRequestedAt: isAiApproved ? state.selectedTeacher.aiAccessRequestedAt : null }
              : state.selectedTeacher,
        }));
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, 'Failed to update AI access approval'));
        return false;
      }
    },
  }))
);
