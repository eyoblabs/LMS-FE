import { create } from 'zustand';
import { teacherApi, Certificate } from '@/lib/api/teacherApi';

interface TeacherCertificatesState {
  certificates: Certificate[];
  isLoading: boolean;
  isGenerating: boolean;
  error: string | null;
  generateCertificate: (studentId: string, courseId: string) => Promise<Certificate | null>;
  revokeCertificate: (certificateId: string, reason?: string) => Promise<boolean>;
}

export const useTeacherCertificatesStore = create<TeacherCertificatesState>((set) => ({
  certificates: [],
  isLoading: false,
  isGenerating: false,
  error: null,

  generateCertificate: async (studentId, courseId) => {
    set({ isGenerating: true, error: null });
    try {
      const generated = await teacherApi.generateCertificate(studentId, courseId);
      set((state) => ({
        certificates: generated ? [generated, ...state.certificates] : state.certificates,
        isGenerating: false,
      }));
      return generated;
    } catch (err: any) {
      set({ error: err.message || 'Failed to generate certificate', isGenerating: false });
      return null;
    }
  },

  revokeCertificate: async (certificateId, reason) => {
    try {
      const updated = await teacherApi.revokeCertificate(certificateId, reason);
      set((state) => ({
        certificates: state.certificates.map((c) =>
          c.id === certificateId ? { ...c, ...updated, isRevoked: true } : c
        ),
        error: null,
      }));
      return true;
    } catch (err: any) {
      set({ error: err.message || 'Failed to revoke certificate' });
      return false;
    }
  },
}));
