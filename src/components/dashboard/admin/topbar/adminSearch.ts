import { type IFuseOptions } from "fuse.js";
import { AdminSection } from "@/types/admin";
import { DisplayCourse } from "@/types/course";
import { Student } from "@/types/teacher";

export type AdminSearchKind = "navigation" | "user" | "course" | "governance" | "action";

export interface AdminSearchRecord {
  id: string;
  kind: AdminSearchKind;
  title: string;
  subtitle: string;
  tag: string;
  section: AdminSection;
  subItem?: string;
  keywords: string[];
}

export const ADMIN_NAV_RECORDS: AdminSearchRecord[] = [
  { id: "nav-dash", kind: "navigation", title: "Dashboard Overview", subtitle: "Platform metrics & activity pulse", tag: "Overview", section: "dashboard", keywords: ["home", "stats", "kpi"] },
  { id: "nav-students", kind: "user", title: "Student Management", subtitle: "Enrolled student records & progress", tag: "Users", section: "users", subItem: "students", keywords: ["learners", "pupils"] },
  { id: "nav-teachers", kind: "user", title: "Teacher Accreditation", subtitle: "Educator profiles & course assignments", tag: "Users", section: "users", subItem: "teachers", keywords: ["instructors", "faculty"] },
  { id: "nav-gemgami", kind: "user", title: "Gemgami Committee", subtitle: "Theological review board members", tag: "Users", section: "users", subItem: "gemgami", keywords: ["reviewers", "theology"] },
  { id: "nav-admins", kind: "user", title: "Administrators", subtitle: "Platform administrators & security roles", tag: "Users", section: "users", subItem: "admins", keywords: ["admins", "security", "superuser"] },
  { id: "nav-rbac", kind: "governance", title: "Role Management & RBAC", subtitle: "Permissions matrix & staff access", tag: "Roles", section: "roles", subItem: "rbac", keywords: ["permissions", "access"] },
  { id: "nav-curriculum", kind: "course", title: "Curriculum & Programs", subtitle: "Academic tracks, degrees & certificates", tag: "Academics", section: "academics", subItem: "curriculum", keywords: ["programs", "syllabus"] },
  { id: "nav-courses", kind: "course", title: "Course Oversight", subtitle: "Catalog audit, syllabus & module review", tag: "Courses", section: "courses", subItem: "monitor", keywords: ["classes", "lessons"] },
  { id: "nav-interviews", kind: "governance", title: "Admissions & Interviews", subtitle: "Applicant screening & scorecards", tag: "Admissions", section: "admissions", subItem: "interviews", keywords: ["entrance", "candidates"] },
  { id: "nav-payments", kind: "governance", title: "Payments & Ledger", subtitle: "Tuition transactions & instructor payouts", tag: "Finance", section: "payments", subItem: "transactions", keywords: ["financial", "billing"] },
  { id: "nav-library", kind: "governance", title: "Digital Library", subtitle: "Ancient manuscripts & liturgical archive", tag: "Library", section: "library", subItem: "manuscripts", keywords: ["books", "geez"] },
  { id: "nav-reports", kind: "governance", title: "Analytics & Reports", subtitle: "Institutional reports & retention KPIs", tag: "Reports", section: "reports", subItem: "overview", keywords: ["metrics", "stats"] },
  { id: "nav-security", kind: "governance", title: "System Security Settings", subtitle: "2FA, session policies & IP whitelist", tag: "Settings", section: "settings", subItem: "security", keywords: ["auth", "protection"] },
  { id: "nav-audit", kind: "governance", title: "Audit Trail & Logs", subtitle: "Immutable system activity log", tag: "Audit", section: "audit-logs", subItem: "all-activities", keywords: ["history", "events"] },
  { id: "nav-workflow", kind: "governance", title: "Workflow Automation", subtitle: "Course publishing & approval stages", tag: "Workflow", section: "workflow", subItem: "approval", keywords: ["pipeline", "queue"] },
  { id: "nav-notifications", kind: "action", title: "Broadcast Notifications", subtitle: "Send platform push & email alerts", tag: "Comms", section: "notifications", subItem: "email", keywords: ["announcement", "alerts"] },
];

export function buildAdminSearchRecords(
  courses: DisplayCourse[] = [],
  students: Student[] = []
): AdminSearchRecord[] {
  const records = [...ADMIN_NAV_RECORDS];

  for (const c of courses) {
    records.push({
      id: `course-${c.id}`,
      kind: "course",
      title: c.title,
      subtitle: `${c.category || "General"} · ${c.lessons || "Course"}`,
      tag: "Live Course",
      section: "courses",
      subItem: "monitor",
      keywords: [c.title, c.category, c.teacherName || ""].filter(Boolean),
    });
  }

  for (const s of students) {
    const fullName = `${s.firstName} ${s.lastName}`.trim();
    records.push({
      id: `student-${s.id}`,
      kind: "user",
      title: fullName,
      subtitle: s.email || "Student",
      tag: "Student",
      section: "users",
      subItem: "students",
      keywords: [fullName, s.email],
    });
  }

  return records;
}

export const ADMIN_FUSE_OPTIONS: IFuseOptions<AdminSearchRecord> = {
  isCaseSensitive: false,
  includeScore: true,
  includeMatches: true,
  threshold: 0.35,
  minMatchCharLength: 2,
  shouldSort: true,
  keys: [
    { name: "title", weight: 0.6 },
    { name: "subtitle", weight: 0.25 },
    { name: "keywords", weight: 0.35 },
    { name: "tag", weight: 0.1 },
  ],
};
