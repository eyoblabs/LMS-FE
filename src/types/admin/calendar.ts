export type CalendarEventType = "Academic" | "Semester" | "Exam" | "Holiday" | "Admission" | "Graduation";
export type CalendarEventPriority = "High" | "Normal" | "Low";
export type CalendarEventScope = "All" | "Undergraduate" | "Seminary" | "Public";

export interface AcademicCalendarEvent {
  id: string;
  title: string;
  titleAmharic: string;
  eventType: CalendarEventType;
  startDate: string;
  endDate?: string;
  ethiopianStartDate: string;
  ethiopianEndDate?: string;
  semester: "Semester I" | "Semester II" | "Summer Kiremt" | "Annual";
  academicYear: string;
  description: string;
  scope: CalendarEventScope;
  priority: CalendarEventPriority;
  status: "Scheduled" | "Ongoing" | "Completed" | "Postponed";
  isPublicHoliday: boolean;
  createdAt: string;
}

export interface AcademicCalendarStats {
  currentYear: string;
  activeSemester: string;
  upcomingEventsCount: number;
  holidaysCount: number;
  examPeriodsCount: number;
}

export interface CreateCalendarEventPayload {
  title: string;
  titleAmharic?: string;
  eventType: CalendarEventType;
  startDate: string;
  endDate?: string;
  ethiopianStartDate?: string;
  ethiopianEndDate?: string;
  semester?: "Semester I" | "Semester II" | "Summer Kiremt" | "Annual";
  academicYear?: string;
  description?: string;
  scope?: CalendarEventScope;
  priority?: CalendarEventPriority;
  status?: "Scheduled" | "Ongoing" | "Completed" | "Postponed";
  isPublicHoliday?: boolean;
}

export type UpdateCalendarEventPayload = Partial<CreateCalendarEventPayload>;

export interface CalendarApiResponse {
  events: AcademicCalendarEvent[];
  stats: AcademicCalendarStats;
}
