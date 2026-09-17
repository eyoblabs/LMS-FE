import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { StudentScheduleEvent } from "@/types/student";
import axiosInstance from "@/lib/axios";

const DEFAULT_SCHEDULE: StudentScheduleEvent[] = [
  {
    id: "evt-1",
    orderNumber: 1,
    dateLabel: "Today",
    timeLabel: "10:00 AM",
    title: "Qene Composition live class",
    type: "class",
    linkHref: "/dashboard/live-classes",
  },
  {
    id: "evt-2",
    orderNumber: 2,
    dateLabel: "Tomorrow",
    timeLabel: "11:59 PM",
    title: "Grammar assignment due",
    type: "assignment",
    linkHref: "/dashboard/assignments/grammar-exercises-noun-forms",
  },
  {
    id: "evt-3",
    orderNumber: 3,
    dateLabel: "Aug 05",
    timeLabel: "10:00 AM",
    title: "Ge'ez oral examination",
    type: "assessment",
    linkHref: "/dashboard/assessments",
  },
];

interface StudentCalendarState {
  events: StudentScheduleEvent[];
  isLoading: boolean;
  fetchCalendar: () => Promise<void>;
}

export const useStudentCalendarStore = create<StudentCalendarState>()(
  devtools((set) => ({
    events: DEFAULT_SCHEDULE,
    isLoading: false,

    fetchCalendar: async () => {
      set({ isLoading: true });
      try {
        const res = await axiosInstance.get("/api/student/calendar");
        if (Array.isArray(res.data) && res.data.length > 0) {
          set({ events: res.data, isLoading: false });
          return;
        }
      } catch {
        // Fallback to default schedule
      }
      set({ isLoading: false });
    },
  }))
);
