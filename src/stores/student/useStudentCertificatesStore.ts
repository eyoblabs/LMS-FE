import { create } from "zustand";
import { devtools } from "zustand/middleware";
import axiosInstance from "@/lib/axios";

export interface CertificateItem {
  id: string;
  certificateNumber: string;
  courseTitle?: string;
  course?: { id: string; title: string };
  issuedAt: string;
  status: string;
  pdfUrl?: string | null;
  verifyUrl?: string;
}

interface StudentCertificatesState {
  certificates: CertificateItem[];
  isLoading: boolean;
  error: string | null;
  fetchCertificates: () => Promise<void>;
}

export const useStudentCertificatesStore = create<StudentCertificatesState>()(
  devtools((set) => ({
    certificates: [],
    isLoading: false,
    error: null,

    fetchCertificates: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<CertificateItem[]>("/api/student/certificates");
        set({
          certificates: Array.isArray(res.data) ? res.data : [],
          isLoading: false,
        });
      } catch (err: unknown) {
        set({
          certificates: [],
          isLoading: false,
          error: err instanceof Error ? err.message : "Failed to fetch certificates",
        });
      }
    },
  }))
);
