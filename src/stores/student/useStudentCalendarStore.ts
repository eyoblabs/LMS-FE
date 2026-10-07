import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  StudentScheduleEvent,
  EthiopianDateObj,
  CalendarFilterType,
} from "@/types/student/calendar";
import { getKenatNow } from "@/lib/calendar/kenatCalendarAdapter";
import { getMonthAcademicSchedule } from "@/lib/calendar/calendarSeedEvents";
import axiosInstance from "@/lib/axios";

interface StudentCalendarState {
  selectedYear: number;
  selectedMonth: number;
  selectedDate: EthiopianDateObj;
  useGeezNumerals: boolean;
  activeFilter: CalendarFilterType;
  events: StudentScheduleEvent[];
  isLoading: boolean;

  nextMonth: () => void;
  prevMonth: () => void;
  goToToday: () => void;
  selectDate: (date: EthiopianDateObj) => void;
  toggleGeezNumerals: () => void;
  setFilter: (filter: CalendarFilterType) => void;
  fetchCalendar: () => Promise<void>;
}

const initialDate = getKenatNow().ethiopian;

export const useStudentCalendarStore = create<StudentCalendarState>()(
  devtools((set, get) => ({
    selectedYear: initialDate.year,
    selectedMonth: initialDate.month,
    selectedDate: initialDate,
    useGeezNumerals: false,
    activeFilter: "all",
    events: [],
    isLoading: false,

    nextMonth: () => {
      const { selectedYear, selectedMonth } = get();
      const nextYear = selectedMonth === 13 ? selectedYear + 1 : selectedYear;
      const nextMonthVal = selectedMonth === 13 ? 1 : selectedMonth + 1;
      set({
        selectedYear: nextYear,
        selectedMonth: nextMonthVal,
        selectedDate: { year: nextYear, month: nextMonthVal, day: 1 },
      });
      get().fetchCalendar();
    },

    prevMonth: () => {
      const { selectedYear, selectedMonth } = get();
      const prevYear = selectedMonth === 1 ? selectedYear - 1 : selectedYear;
      const prevMonthVal = selectedMonth === 1 ? 13 : selectedMonth - 1;
      set({
        selectedYear: prevYear,
        selectedMonth: prevMonthVal,
        selectedDate: { year: prevYear, month: prevMonthVal, day: 1 },
      });
      get().fetchCalendar();
    },

    goToToday: () => {
      const now = getKenatNow().ethiopian;
      set({
        selectedYear: now.year,
        selectedMonth: now.month,
        selectedDate: now,
      });
      get().fetchCalendar();
    },

    selectDate: (date: EthiopianDateObj) => set({ selectedDate: date }),

    toggleGeezNumerals: () =>
      set((state) => ({ useGeezNumerals: !state.useGeezNumerals })),

    setFilter: (filter: CalendarFilterType) => set({ activeFilter: filter }),

    fetchCalendar: async () => {
      set({ isLoading: true });
      const { selectedYear, selectedMonth } = get();
      const loadedEvents: StudentScheduleEvent[] = [];

      try {
        const url = `/api/student/calendar?year=${selectedYear}&month=${selectedMonth}`;
        const res = await axiosInstance.get(url);
        if (Array.isArray(res.data) && res.data.length > 0) {
          loadedEvents.push(...res.data);
        }
      } catch {
        loadedEvents.push(...getMonthAcademicSchedule(selectedYear, selectedMonth));
      }

      set({ events: loadedEvents, isLoading: false });
    },
  }))
);
