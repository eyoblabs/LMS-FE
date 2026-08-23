import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import axiosInstance from '@/lib/axios';
import { notifyError, notifySuccess } from '@/lib/notify';
import { Certificate } from '@/types/teacher';

interface TeacherCertificatesState {
  certificates: Certificate[];
  isLoading: boolean;
  isGenerating: boolean;
  error: string | null;
  fetchCertificates: () => Promise<void>;
  fetchCertificateDetail: (id: string) => Promise<Certificate | null>;
  generateCertificate: (studentId: string, courseId: string) => Promise<Certificate | null>;
  revokeCertificate: (certificateId: string, reason?: string) => Promise<boolean>;
}

export const useTeacherCertificatesStore = create<TeacherCertificatesState>()(
  devtools((set) => ({
    certificates: [],
    isLoading: false,
    isGenerating: false,
    error: null,

    fetchCertificates: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<Certificate[]>('/api/teacher/certificates');
        set({ certificates: Array.isArray(res.data) ? res.data : [], isLoading: false });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to fetch certificates';
        set({ error: message, isLoading: false });
      }
    },

    fetchCertificateDetail: async (id: string) => {
      try {
        const res = await axiosInstance.get<Certificate>(`/api/teacher/certificates/${id}`);
        return res.data;
      } catch (err: unknown) {
        console.error('Failed to fetch certificate detail:', err);
        return null;
      }
    },

    generateCertificate: async (studentId, courseId) => {
      set({ isGenerating: true, error: null });
      try {
        const res = await axiosInstance.post<Certificate>('/api/teacher/certificates/generate', {
          student_id: studentId,
          course_id: courseId,
        });
        const generated = res.data;
        set((state) => ({
          certificates: generated ? [generated, ...state.certificates] : state.certificates,
          isGenerating: false,
        }));
        notifySuccess('Certificate generated.');
        return generated;
      } catch (err: unknown) {
        set({ error: 'Failed to generate certificate', isGenerating: false });
        notifyError(err, 'Failed to generate the certificate. Please try again.');
        return null;
      }
    },

    revokeCertificate: async (certificateId, reason) => {
      try {
        const res = await axiosInstance.post(`/api/teacher/certificates/${certificateId}/revoke`, {
          reason: reason || 'No reason provided',
        });
        set((state) => ({
          certificates: state.certificates.map((c) =>
            c.id === certificateId ? { ...c, ...(res.data as object), isRevoked: true } : c
          ),
          error: null,
        }));
        notifySuccess('Certificate revoked.');
        return true;
      } catch (err: unknown) {
        set({ error: 'Failed to revoke certificate' });
        notifyError(err, 'Failed to revoke the certificate. Please try again.');
        return false;
      }
    },
  }))
);
