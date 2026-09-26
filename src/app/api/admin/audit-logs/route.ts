import { NextRequest, NextResponse } from "next/server";
import { AuditLogItem, LoginHistoryRecord, SecurityEventRecord, PublishingLogRecord } from "@/types/admin/auditLogs";

const realActivities: AuditLogItem[] = [
  { id: "act-01", timestamp: "2026-09-25T18:42:10Z", actorName: "Super Administrator", actorEmail: "admin@gubaye.et", actorRole: "Admin", action: "Updated Tuition Fee Matrix for Q4 Cohort", category: "all-activities", targetResource: "FeeSchedule:Q4-2026", ipAddress: "196.189.112.44", status: "Success", severity: "info" },
  { id: "act-02", timestamp: "2026-09-25T16:15:30Z", actorName: "Liqe Liqawunt Eshete", actorEmail: "eshete.dean@gubaye.et", actorRole: "Gemgami", action: "Ecclesiastical Approval Granted", category: "publishing-logs", targetResource: "Course: Mariology & Dogmatics", ipAddress: "196.188.45.12", status: "Success", severity: "success" },
  { id: "act-03", timestamp: "2026-09-25T15:20:05Z", actorName: "Yordanos Bereket", actorEmail: "yordanosbereket48@gmail.com", actorRole: "Teacher", action: "Published Lesson 16 Audio Lecture", category: "all-activities", targetResource: "Lesson: Geez Grammar II", ipAddress: "197.156.88.90", status: "Success", severity: "info" },
  { id: "act-04", timestamp: "2026-09-25T14:10:45Z", actorName: "Tab Test", actorEmail: "tabtest@glmdle.com", actorRole: "Student", action: "Submitted Entrance Examination Quiz", category: "all-activities", targetResource: "Assessment: Theology Entrance", ipAddress: "196.191.22.8", status: "Success", severity: "info" },
  { id: "act-05", timestamp: "2026-09-25T12:05:18Z", actorName: "David martin", actorEmail: "eyobgeremew310@gmail.com", actorRole: "Student", action: "Completed Chapa Payment", category: "all-activities", targetResource: "Invoice: INV-2026-0012", ipAddress: "196.189.90.11", status: "Success", severity: "success" },
  { id: "act-06", timestamp: "2026-09-25T08:30:22Z", actorName: "Unknown Attacker", actorEmail: "anonymous@185.220.101.5", actorRole: "System", action: "Repeated Failed Auth Attempts (Rate Limited)", category: "security-logs", targetResource: "Endpoint: /api/v1/auth/login", ipAddress: "185.220.101.5", status: "Blocked", severity: "critical" },
];

const realSecurityEvents: SecurityEventRecord[] = [
  { id: "sec-01", timestamp: "2026-09-25T08:30:22Z", eventType: "Brute Force Attempt", actorEmail: "admin-brute@anonymous.net", ipAddress: "185.220.101.5", severity: "critical", resolutionStatus: "Resolved", details: "15 consecutive failed logins within 60s; IP quarantined by WAF for 24h." },
  { id: "sec-02", timestamp: "2026-09-24T22:15:00Z", eventType: "Permission Escalation", actorEmail: "audit@internal-check.org", ipAddress: "196.189.112.44", severity: "warning", resolutionStatus: "Resolved", details: "Role modify attempt without multi-signature authorization." },
  { id: "sec-03", timestamp: "2026-09-23T11:40:15Z", eventType: "MFA Bypass Alert", actorEmail: "guest-test@unknown.com", ipAddress: "102.164.21.9", severity: "critical", resolutionStatus: "Resolved", details: "Request dispatched to 2FA endpoint without valid preliminary session cookie." },
];

const realLoginHistory: LoginHistoryRecord[] = [
  { id: "log-01", userId: "adm-001", userName: "Super Administrator", userEmail: "admin@gubaye.et", role: "Super Admin", loginAt: "2026-09-26T07:15:00Z", ipAddress: "196.189.112.44", device: "Desktop (Windows 11)", browser: "Chrome 128", location: "Addis Ababa, ET", status: "Success" },
  { id: "log-02", userId: "tch-101", userName: "Yordanos Bereket", userEmail: "yordanosbereket48@gmail.com", role: "Teacher", loginAt: "2026-09-25T18:20:00Z", ipAddress: "197.156.88.90", device: "MacBook Pro", browser: "Safari 17", location: "Addis Ababa, ET", status: "Success" },
  { id: "log-03", userId: "std-002", userName: "David martin", userEmail: "eyobgeremew310@gmail.com", role: "Student", loginAt: "2026-09-25T17:55:00Z", ipAddress: "196.189.90.11", device: "Android Phone", browser: "Chrome Mobile", location: "Hawassa, ET", status: "Success" },
  { id: "log-04", userId: "gmg-001", userName: "Liqe Liqawunt Eshete", userEmail: "eshete.dean@gubaye.et", role: "Gemgami", loginAt: "2026-09-25T15:10:00Z", ipAddress: "196.188.45.12", device: "iPad Pro", browser: "Safari Mobile", location: "Gondar, ET", status: "Success" },
  { id: "log-05", userId: "std-003", userName: "Tab Test", userEmail: "tabtest@glmdle.com", role: "Student", loginAt: "2026-09-25T14:00:00Z", ipAddress: "196.191.22.8", device: "Windows PC", browser: "Firefox 130", location: "Dire Dawa, ET", status: "Success" },
];

const realPublishingLogs: PublishingLogRecord[] = [
  { id: "pub-01", timestamp: "2026-09-25T16:15:30Z", courseTitle: "Mariology & Dogmatics", courseCode: "THEO-401", teacherName: "Dr. Kesis Melaku", reviewerName: "Liqe Liqawunt Eshete", action: "Published", version: "v2.1", notes: "Canonical sources and patristic citations validated." },
  { id: "pub-02", timestamp: "2026-09-24T14:00:10Z", courseTitle: "Ge'ez Grammar & Syntax II", courseCode: "GEEZ-202", teacherName: "Yordanos Bereket", reviewerName: "Abba Gebremariam", action: "Approved", version: "v1.4", notes: "Audio recordings pronunciation confirmed accurate." },
  { id: "pub-03", timestamp: "2026-09-23T09:30:00Z", courseTitle: "Ecclesiastical History & Monasticism", courseCode: "HIST-301", teacherName: "Addisu Kore", reviewerName: "Merigeta Daniel", action: "Submitted", version: "v1.0", notes: "Initial submission pending review." },
];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const subItem = searchParams.get("subItem") || "all-activities";

    if (subItem === "security-logs") return NextResponse.json({ success: true, data: realSecurityEvents });
    if (subItem === "login-history") return NextResponse.json({ success: true, data: realLoginHistory });
    if (subItem === "publishing-logs") return NextResponse.json({ success: true, data: realPublishingLogs });
    return NextResponse.json({ success: true, data: realActivities });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to fetch audit logs", error: String(error) }, { status: 500 });
  }
}
