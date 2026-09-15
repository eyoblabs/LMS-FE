export interface MetricCard {
  id: string;
  label: string;
  value: number;
  tone?: "default" | "pending" | "success" | "danger" | "muted" | "warning";
  hint?: string;
}

export interface LiveClassRow {
  id: string;
  title: string;
  teacher: string;
  initials: string;
  scheduled: string;
  attendees: number;
  status: "pending" | "approved" | "rejected";
}

export interface DiscussionReport {
  id: string;
  category: "Inappropriate" | "Spam" | "Off-Topic";
  status: "Open" | "Resolved" | "Dismissed";
  quote: string;
  author: string;
  thread: string;
  reporter: string;
  date: string;
  reason: string;
}

export interface TeacherApplication {
  id: string;
  name: string;
  email: string;
  initials: string;
  status: "pending" | "verified" | "rejected";
  subjects: string[];
  credentials: string;
  requestedAt: string;
  reviewedBy?: string;
}

export interface AnalyticsBar {
  label: string;
  value: number;
  color: string;
}

export interface ReviewerStat {
  name: string;
  initials: string;
  total: number;
  approved: number;
  rejected: number;
  avgTime: string;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  target: string;
  actor: string;
  time: string;
  comment: string;
  tone: "success" | "warning" | "danger" | "info";
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  kind: "system" | "teacher";
  unread?: boolean;
}
