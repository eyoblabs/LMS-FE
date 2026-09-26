export type AuditLogCategory = "all-activities" | "security-logs" | "login-history" | "publishing-logs";

export type AuditSeverity = "info" | "warning" | "critical" | "success";

export interface AuditLogItem {
  id: string;
  timestamp: string;
  actorName: string;
  actorEmail: string;
  actorRole: "Admin" | "Teacher" | "Gemgami" | "Student" | "System";
  action: string;
  category: AuditLogCategory;
  targetResource: string;
  ipAddress: string;
  status: "Success" | "Failed" | "Blocked" | "Flagged";
  severity: AuditSeverity;
  metadata?: Record<string, string | number | boolean>;
}

export interface LoginHistoryRecord {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  role: string;
  loginAt: string;
  ipAddress: string;
  device: string;
  browser: string;
  location: string;
  status: "Success" | "Failed MFA" | "Invalid Password" | "Locked";
}

export interface SecurityEventRecord {
  id: string;
  timestamp: string;
  eventType: "Brute Force Attempt" | "Permission Escalation" | "Token Revocation" | "Suspicious Export" | "MFA Bypass Alert";
  actorEmail: string;
  ipAddress: string;
  severity: "critical" | "warning" | "info";
  resolutionStatus: "Open" | "Investigating" | "Resolved" | "False Positive";
  details: string;
}

export interface PublishingLogRecord {
  id: string;
  timestamp: string;
  courseTitle: string;
  courseCode: string;
  teacherName: string;
  reviewerName: string;
  action: "Submitted" | "Reviewed" | "Approved" | "Published" | "Rejected";
  version: string;
  notes?: string;
}
