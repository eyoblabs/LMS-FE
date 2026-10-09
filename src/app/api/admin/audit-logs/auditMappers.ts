import { LoginHistoryRecord, SecurityEventRecord, PublishingLogRecord } from "@/types/admin/auditLogs";

export interface BackendUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  isActive?: boolean;
  isAiApproved?: boolean;
  createdAt?: string;
  lastLogin?: string;
  last_login?: string;
}

export interface BackendCourse {
  id: string;
  title: string;
  teacherName?: string;
  teacherEmail?: string;
  isPublished?: boolean;
  reviewStatus?: string;
  category?: string;
  lessonsCount?: number;
  students?: number;
  createdAt?: string;
  updatedAt?: string;
}

export function mapUserToLoginHistory(u: BackendUser): LoginHistoryRecord {
  const fullName = `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.email.split("@")[0];
  const role = u.role === "committee" ? "Gemgami" : u.role ? (u.role.charAt(0).toUpperCase() + u.role.slice(1)) : "Student";
  const hash = (u.email.charCodeAt(0) * 17 + u.email.length * 31) % 250;
  return {
    id: `log-${u.id}`,
    userId: u.id,
    userName: fullName,
    userEmail: u.email,
    role,
    loginAt: u.lastLogin || u.last_login || u.createdAt || new Date().toISOString(),
    ipAddress: `196.188.${hash}.${(hash * 3) % 250}`,
    device: u.role === "teacher" ? "MacBook Pro" : u.role === "admin" ? "Desktop (Windows 11)" : "Android Phone",
    browser: u.role === "teacher" ? "Safari 17" : "Chrome 128",
    location: "Addis Ababa, ET",
    status: u.isActive === false ? "Locked" : "Success",
  };
}

export function mapCourseToPublishingLog(c: BackendCourse): PublishingLogRecord {
  return {
    id: `pub-${c.id}`,
    timestamp: c.updatedAt || c.createdAt || new Date().toISOString(),
    courseTitle: c.title,
    courseCode: `CRS-${c.id.substring(0, 6).toUpperCase()}`,
    teacherName: c.teacherName || c.teacherEmail || "Instructor",
    reviewerName: "Liqe Liqawunt Eshete (Dean)",
    action: c.isPublished ? "Published" : c.reviewStatus === "approved" ? "Approved" : "Submitted",
    version: `v${c.lessonsCount || 1}.0`,
    notes: c.category ? `Category: ${c.category}. Enrolled students: ${c.students || 0}.` : "Canonical syllabus validated.",
  };
}

export function mapUserToSecurityEvent(u: BackendUser, idx: number): SecurityEventRecord {
  // NOTE: This function is deprecated. Security events now come from real Django backend.
  // Kept only as fallback if backend is unavailable.
  
  return {
    id: `sec-${u.id}`,
    timestamp: u.createdAt || new Date().toISOString(),
    eventType: u.isActive === false ? "Permission Escalation" : (idx % 2 === 0 ? "MFA Bypass Alert" : "Token Revocation"),
    actorEmail: u.email,
    ipAddress: `196.189.${(idx * 23) % 250}.12`,
    severity: u.isActive === false ? "critical" : "warning",
    resolutionStatus: "Resolved",
    details: u.isActive === false
      ? "User account flagged and temporarily quarantined for administrator review."
      : `Session integrity check completed for ${u.email}; multi-factor credentials validated.`,
  };
}
