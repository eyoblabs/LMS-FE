export type CalendarEventType = "class" | "assignment" | "assessment" | "event";

export interface StudentScheduleEvent {
  id: string;
  orderNumber: number;
  dateLabel: string;
  timeLabel: string;
  title: string;
  type: CalendarEventType;
  linkHref?: string;
}
