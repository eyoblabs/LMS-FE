export type CalendarEventType =
  | "class"
  | "assignment"
  | "assessment"
  | "event";

export type CalendarFilterType =
  | "all"
  | "class"
  | "assignment"
  | "assessment"
  | "holiday";

export interface EthiopianDateObj {
  year: number;
  month: number;
  day: number;
}

export interface GregorianDateObj {
  year: number;
  month: number;
  day: number;
}

export interface StudentScheduleEvent {
  id: string;
  orderNumber: number;
  dateLabel: string;
  timeLabel: string;
  title: string;
  type: CalendarEventType;
  linkHref?: string;
  isoDate?: string;
  ethiopianDate?: EthiopianDateObj;
  courseTitle?: string;
  location?: string;
  description?: string;
  statusBadge?: string;
  isHoliday?: boolean;
  holidayTags?: string[];
}

export interface KenatHolidayInfo {
  key: string;
  name?: string;
  description?: string;
  tags?: string[];
}

export interface KenatDayData {
  ethiopian: EthiopianDateObj & { display: string };
  gregorian: GregorianDateObj & { display: string };
  weekday: number;
  weekdayName: string;
  isToday: boolean;
  holidays: KenatHolidayInfo[];
}
