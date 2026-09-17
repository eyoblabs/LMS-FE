import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  StudentLiveClassItem,
  LiveClassesStats,
  LiveClassTab,
} from "@/types/student";
import axiosInstance from "@/lib/axios";

const DEFAULT_STATS: LiveClassesStats = {
  classesToday: 1,
  classesThisWeek: 3,
  attendancePercent: 91,
};

const DEFAULT_CLASSES: StudentLiveClassItem[] = [
  {
    id: "qene-composition-1",
    title: "Qene Composition",
    moduleSubtitle: "Module 4 — Meter & form",
    teacherName: "Memhir Yohannes",
    location: "Online classroom",
    scheduledDateLabel: "Today",
    scheduledTimeLabel: "10:00 AM",
    durationLabel: "90 min",
    statusBadge: "STARTING SOON",
    roomIsOpen: true,
    canJoin: true,
    roomUrl: "/dashboard/live-classes/qene-composition",
  },
  {
    id: "zema-foundations-1",
    title: "Zema Foundations",
    moduleSubtitle: "Voice & chant practice",
    teacherName: "Memhir Abebe",
    location: "Online classroom",
    scheduledDateLabel: "Today",
    scheduledTimeLabel: "02:00 PM",
    durationLabel: "60 min",
    statusBadge: "UPCOMING",
    roomIsOpen: false,
    canJoin: false,
    roomUrl: "/dashboard/live-classes/zema-foundations",
  },
  {
    id: "geez-language-1",
    title: "Ge'ez Language",
    moduleSubtitle: "Reading traditional texts",
    teacherName: "Memhir Yohannes",
    location: "Online classroom",
    scheduledDateLabel: "Aug 04",
    scheduledTimeLabel: "11:00 AM",
    durationLabel: "75 min",
    statusBadge: "UPCOMING",
    roomIsOpen: false,
    canJoin: false,
    roomUrl: "/dashboard/live-classes/geez-language",
  },
];

interface StudentLiveClassesState {
  classes: StudentLiveClassItem[];
  stats: LiveClassesStats;
  activeTab: LiveClassTab;
  isLoading: boolean;
  error: string | null;
  setActiveTab: (tab: LiveClassTab) => void;
  fetchLiveClasses: () => Promise<void>;
}

export const useStudentLiveClassesStore = create<StudentLiveClassesState>()(
  devtools((set) => ({
    classes: DEFAULT_CLASSES,
    stats: DEFAULT_STATS,
    activeTab: "upcoming",
    isLoading: false,
    error: null,

    setActiveTab: (tab: LiveClassTab) => set({ activeTab: tab }),

    fetchLiveClasses: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<{
          classes?: StudentLiveClassItem[];
          stats?: LiveClassesStats;
        }>("/api/student/live-classes");
        if (res.data.classes && Array.isArray(res.data.classes)) {
          set({
            classes: res.data.classes,
            stats: res.data.stats ?? DEFAULT_STATS,
            isLoading: false,
          });
        } else {
          set({ isLoading: false });
        }
      } catch {
        set({ isLoading: false });
      }
    },
  }))
);
