import type { TranslationKey } from "@/i18n";
import type { AcademicCalendarEvent } from "@/types/admin/calendar";
import type {
  CalendarEventPriority,
  CalendarEventScope,
  CalendarEventType,
} from "@/types/admin/calendar";

/**
 * `CalendarEventType` is a fixed backend enum — map it, never compare or
 * display translated text. Local to the admin calendar because the student
 * calendar has its own distinct `CalendarEventType` union in `@/types/student`.
 */
export const ADMIN_CALENDAR_EVENT_TYPE_KEY: Record<CalendarEventType, TranslationKey> = {
  Academic: "adminAcademicCalendar.typeAcademic",
  Semester: "adminAcademicCalendar.typeSemester",
  Exam: "adminAcademicCalendar.typeExam",
  Holiday: "adminAcademicCalendar.typeHoliday",
  Admission: "adminAcademicCalendar.typeAdmission",
  Graduation: "adminAcademicCalendar.typeGraduation",
};

export const ADMIN_CALENDAR_SCOPE_KEY: Record<CalendarEventScope, TranslationKey> = {
  All: "adminAcademicCalendar.optAllCohorts",
  Undergraduate: "adminAcademicCalendar.optUndergraduate",
  Seminary: "adminAcademicCalendar.optSeminaryOnly",
  Public: "adminAcademicCalendar.optPublicAudits",
};

export const ADMIN_CALENDAR_PRIORITY_KEY: Record<CalendarEventPriority, TranslationKey> = {
  High: "adminAcademicCalendar.optHigh",
  Normal: "adminAcademicCalendar.optNormal",
  Low: "adminAcademicCalendar.optLow",
};

export type AdminCalendarSemester = AcademicCalendarEvent["semester"];

export const ADMIN_CALENDAR_SEMESTER_KEY: Record<AdminCalendarSemester, TranslationKey> = {
  "Semester I": "adminAcademicCalendar.semesterOne",
  "Semester II": "adminAcademicCalendar.semesterTwo",
  "Summer Kiremt": "adminAcademicCalendar.summerKiremt",
  Annual: "adminAcademicCalendar.annualTerm",
};

export const ADMIN_CALENDAR_STATUS_KEY: Record<AcademicCalendarEvent["status"], TranslationKey> = {
  Scheduled: "adminStatus.scheduled",
  Ongoing: "adminStatus.ongoing",
  Completed: "adminStatus.completed",
  Postponed: "adminAcademicCalendar.statusPostponed",
};
