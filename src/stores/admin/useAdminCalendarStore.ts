import { create } from "zustand";
import { devtools } from "zustand/middleware";
import axiosInstance from "@/lib/axios";
import { toast } from "sonner";
import { extractErrorMessage } from "@/lib/utils";
import {
  AcademicCalendarEvent,
  AcademicCalendarStats,
  CreateCalendarEventPayload,
  UpdateCalendarEventPayload,
  CalendarApiResponse,
  CalendarEventType,
} from "@/types/admin/calendar";

interface AdminCalendarState {
  events: AcademicCalendarEvent[];
  stats: AcademicCalendarStats | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  typeFilter: "All" | CalendarEventType;
  semesterFilter: "All" | "Semester I" | "Semester II" | "Summer Kiremt";
  viewMode: "timeline" | "table";
  calendarFormat: "ethiopian" | "gregorian";
  selectedEvent: AcademicCalendarEvent | null;
  isDrawerOpen: boolean;
  isFormOpen: boolean;
  editingEvent: AcademicCalendarEvent | null;

  fetchCalendar: () => Promise<void>;
  createEvent: (payload: CreateCalendarEventPayload) => Promise<boolean>;
  updateEvent: (id: string, payload: UpdateCalendarEventPayload) => Promise<boolean>;
  deleteEvent: (id: string) => Promise<boolean>;
  openDrawer: (e: AcademicCalendarEvent) => void;
  closeDrawer: () => void;
  openForm: (e?: AcademicCalendarEvent) => void;
  closeForm: () => void;
  setSearchQuery: (q: string) => void;
  setTypeFilter: (f: "All" | CalendarEventType) => void;
  setSemesterFilter: (s: "All" | "Semester I" | "Semester II" | "Summer Kiremt") => void;
  setViewMode: (v: "timeline" | "table") => void;
  toggleCalendarFormat: () => void;
}

export const useAdminCalendarStore = create<AdminCalendarState>()(
  devtools((set) => ({
    events: [],
    stats: null,
    isLoading: false,
    error: null,
    searchQuery: "",
    typeFilter: "All",
    semesterFilter: "All",
    viewMode: "timeline",
    calendarFormat: "ethiopian",
    selectedEvent: null,
    isDrawerOpen: false,
    isFormOpen: false,
    editingEvent: null,

    fetchCalendar: async () => {
      set({ isLoading: true, error: null });
      try {
        const res = await axiosInstance.get<CalendarApiResponse>("/api/admin/academics/calendar");
        set({ events: res.data.events || [], stats: res.data.stats || null, isLoading: false });
      } catch (err: unknown) {
        set({ error: extractErrorMessage(err, "Failed to load academic calendar"), isLoading: false });
      }
    },

    createEvent: async (payload) => {
      try {
        const res = await axiosInstance.post<AcademicCalendarEvent>("/api/admin/academics/calendar", payload);
        toast.success(`Event "${payload.title}" scheduled`);
        set((s) => ({ events: [...s.events, res.data], isFormOpen: false, editingEvent: null }));
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, "Failed to schedule event"));
        return false;
      }
    },

    updateEvent: async (id, payload) => {
      try {
        set((s) => ({
          events: s.events.map((e) => (e.id === id ? { ...e, ...payload } : e)),
          isFormOpen: false,
          editingEvent: null,
        }));
        toast.success("Calendar event updated");
        return true;
      } catch (err: unknown) {
        toast.error(extractErrorMessage(err, "Failed to update event"));
        return false;
      }
    },

    deleteEvent: async (id) => {
      set((s) => ({
        events: s.events.filter((e) => e.id !== id),
        selectedEvent: s.selectedEvent?.id === id ? null : s.selectedEvent,
        isDrawerOpen: s.selectedEvent?.id === id ? false : s.isDrawerOpen,
      }));
      toast.success("Event removed from calendar");
      return true;
    },

    openDrawer: (e) => set({ selectedEvent: e, isDrawerOpen: true }),
    closeDrawer: () => set({ isDrawerOpen: false, selectedEvent: null }),
    openForm: (e) => set({ editingEvent: e || null, isFormOpen: true }),
    closeForm: () => set({ isFormOpen: false, editingEvent: null }),
    setSearchQuery: (searchQuery) => set({ searchQuery }),
    setTypeFilter: (typeFilter) => set({ typeFilter }),
    setSemesterFilter: (semesterFilter) => set({ semesterFilter }),
    setViewMode: (viewMode) => set({ viewMode }),
    toggleCalendarFormat: () =>
      set((s) => ({ calendarFormat: s.calendarFormat === "ethiopian" ? "gregorian" : "ethiopian" })),
  }))
);
