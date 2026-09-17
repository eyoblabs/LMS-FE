export type LiveClassStatusBadge =
  | "STARTING SOON"
  | "UPCOMING"
  | "LIVE NOW"
  | "COMPLETED";

export type LiveClassTab = "upcoming" | "live" | "completed";

export interface StudentLiveClassItem {
  id: string;
  title: string;
  moduleSubtitle: string;
  teacherName: string;
  location: string;
  scheduledDateLabel: string;
  scheduledTimeLabel: string;
  durationLabel: string;
  statusBadge: LiveClassStatusBadge;
  roomIsOpen: boolean;
  canJoin: boolean;
  roomUrl?: string;
}

export interface LiveClassesStats {
  classesToday: number;
  classesThisWeek: number;
  attendancePercent: number;
}
