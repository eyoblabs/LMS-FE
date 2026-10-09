import { create } from "zustand";
import {
  StudentReportItem,
  TeacherReportItem,
  GemgamiReportItem,
  FinanceReportItem,
  PlatformHealthMetric,
  ReportType,
} from "@/types/admin/reports";

interface PaginationInfo {
  page: number;
  pageSize: number;
  total: number;
  pages: number;
}

export interface CourseAnalytic {
  courseId: string;
  title: string;
  enrolled: number;
  avgProgress: number;
  dropOffRate: number;
  graduatedStudents: number;
  completionRate?: number;
  avgQuizScore?: number;
  completions?: number;
}

interface ReportsState {
  students: StudentReportItem[];
  teachers: TeacherReportItem[];
  gemgami: GemgamiReportItem[];
  finance: FinanceReportItem[];
  platform: PlatformHealthMetric | null;
  learningAnalytics: CourseAnalytic[];
  referrals: import("@/types/admin/reports").ReferralReportData | null;
  isLoading: boolean;
  isLoadingAnalytics: boolean;
  activeType: ReportType;
  dateRange: "7d" | "30d" | "90d" | "all";
  
  // Pagination
  pagination: {
    students: PaginationInfo;
    teachers: PaginationInfo;
    gemgami: PaginationInfo;
  };
  studentPage: number;
  teacherPage: number;
  gemgamiPage: number;

  setActiveType: (type: ReportType) => void;
  setDateRange: (range: "7d" | "30d" | "90d" | "all") => void;
  setStudentPage: (page: number) => void;
  setTeacherPage: (page: number) => void;
  setGemgamiPage: (page: number) => void;
  fetchReport: (type: ReportType, page?: number) => Promise<void>;
  fetchAllReports: () => Promise<void>;
  fetchLearningAnalytics: () => Promise<void>;
}

export const useAdminReportsStore = create<ReportsState>((set, get) => ({
  students: [],
  teachers: [],
  gemgami: [],
  finance: [],
  platform: null,
  learningAnalytics: [],
  referrals: null,
  isLoading: false,
  isLoadingAnalytics: false,
  activeType: "students",
  dateRange: "30d",
  
  pagination: {
    students: { page: 1, pageSize: 50, total: 0, pages: 0 },
    teachers: { page: 1, pageSize: 50, total: 0, pages: 0 },
    gemgami: { page: 1, pageSize: 50, total: 0, pages: 0 },
  },
  studentPage: 1,
  teacherPage: 1,
  gemgamiPage: 1,

  setActiveType: (activeType) => set({ activeType }),
  setDateRange: (dateRange) => set({ dateRange }),
  setStudentPage: (page) => {
    set({ studentPage: page });
    get().fetchReport("students", page);
  },
  setTeacherPage: (page) => {
    set({ teacherPage: page });
    get().fetchReport("teachers", page);
  },
  setGemgamiPage: (page) => {
    set({ gemgamiPage: page });
    get().fetchReport("gemgami", page);
  },

  fetchReport: async (type, page = 1) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`/api/admin/reports?type=${type}&page=${page}&page_size=50`);
      const json = await res.json();
      if (json.success) {
        const paginationInfo = json.pagination || { page, pageSize: 50, total: json.data.length, pages: 1 };
        
        if (type === "students") {
          set({
            students: json.data,
            pagination: { ...get().pagination, students: paginationInfo },
            studentPage: page,
          });
        }
        if (type === "teachers") {
          set({
            teachers: json.data,
            pagination: { ...get().pagination, teachers: paginationInfo },
            teacherPage: page,
          });
        }
        if (type === "gemgami") {
          set({
            gemgami: json.data,
            pagination: { ...get().pagination, gemgami: paginationInfo },
            gemgamiPage: page,
          });
        }
        if (type === "finance") set({ finance: json.data });
        if (type === "platform") set({ platform: json.data });
        if (type === "referrals") set({ referrals: json.data });
      }
    } catch (err) {
      console.error("Failed to fetch report:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchAllReports: async () => {
    set({ isLoading: true });
    try {
      const types: ReportType[] = ["students", "teachers", "gemgami", "finance", "platform", "referrals"];
      await Promise.all(
        types.map(async (t) => {
          const page = t === "students" ? get().studentPage : t === "teachers" ? get().teacherPage : t === "gemgami" ? get().gemgamiPage : 1;
          const res = await fetch(`/api/admin/reports?type=${t}&page=${page}&page_size=50`);
          const json = await res.json();
          if (json.success) {
            const paginationInfo = json.pagination || { page, pageSize: 50, total: json.data.length, pages: 1 };
            
            if (t === "students") set({ students: json.data, pagination: { ...get().pagination, students: paginationInfo } });
            if (t === "teachers") set({ teachers: json.data, pagination: { ...get().pagination, teachers: paginationInfo } });
            if (t === "gemgami") set({ gemgami: json.data, pagination: { ...get().pagination, gemgami: paginationInfo } });
            if (t === "finance") set({ finance: json.data });
            if (t === "platform") set({ platform: json.data });
            if (t === "referrals") set({ referrals: json.data });
          }
        })
      );
    } catch (err) {
      console.error("Failed to fetch all reports:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchLearningAnalytics: async () => {
    set({ isLoadingAnalytics: true });
    try {
      const res = await fetch("/api/admin/reports?type=learning-analytics");
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        set({ learningAnalytics: json.data });
      }
    } catch (err) {
      console.error("Failed to fetch learning analytics:", err);
    } finally {
      set({ isLoadingAnalytics: false });
    }
  },
}))
