import { create } from "zustand";
import {
  StudentReportItem,
  TeacherReportItem,
  GemgamiReportItem,
  FinanceReportItem,
  PlatformHealthMetric,
  ReportType,
} from "@/types/admin/reports";

interface ReportsState {
  students: StudentReportItem[];
  teachers: TeacherReportItem[];
  gemgami: GemgamiReportItem[];
  finance: FinanceReportItem[];
  platform: PlatformHealthMetric | null;
  isLoading: boolean;
  activeType: ReportType;
  dateRange: "7d" | "30d" | "90d" | "all";

  setActiveType: (type: ReportType) => void;
  setDateRange: (range: "7d" | "30d" | "90d" | "all") => void;
  fetchReport: (type: ReportType) => Promise<void>;
  fetchAllReports: () => Promise<void>;
}

export const useAdminReportsStore = create<ReportsState>((set) => ({
  students: [],
  teachers: [],
  gemgami: [],
  finance: [],
  platform: null,
  isLoading: false,
  activeType: "students",
  dateRange: "30d",

  setActiveType: (activeType) => set({ activeType }),
  setDateRange: (dateRange) => set({ dateRange }),

  fetchReport: async (type) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`/api/admin/reports?type=${type}`);
      const json = await res.json();
      if (json.success) {
        if (type === "students") set({ students: json.data });
        if (type === "teachers") set({ teachers: json.data });
        if (type === "gemgami") set({ gemgami: json.data });
        if (type === "finance") set({ finance: json.data });
        if (type === "platform") set({ platform: json.data });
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
      const types: ReportType[] = ["students", "teachers", "gemgami", "finance", "platform"];
      await Promise.all(
        types.map(async (t) => {
          const res = await fetch(`/api/admin/reports?type=${t}`);
          const json = await res.json();
          if (json.success) {
            if (t === "students") set({ students: json.data });
            if (t === "teachers") set({ teachers: json.data });
            if (t === "gemgami") set({ gemgami: json.data });
            if (t === "finance") set({ finance: json.data });
            if (t === "platform") set({ platform: json.data });
          }
        })
      );
    } catch (err) {
      console.error("Failed to fetch all reports:", err);
    } finally {
      set({ isLoading: false });
    }
  },
}));
