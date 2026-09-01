import axiosInstance from "./axios";
import { downloadCsv } from "./csv";

interface ReportResult {
  filename: string;
  rowCount: number;
}

export async function generateAttendanceCsv(): Promise<ReportResult> {
  const res = await axiosInstance.get("/api/teacher/live-classes");
  const classes = (res.data?.results ?? res.data ?? []) as {
    title: string;
    scheduledAt: string;
    durationMinutes: number;
    status: string;
    attendees?: { initials: string }[];
  }[];
  const rows = classes.map((c) => [
    c.title, c.scheduledAt, String(c.durationMinutes), c.status, String(c.attendees?.length ?? 0),
  ]);
  downloadCsv("attendance_report.csv", ["Session", "Scheduled At", "Duration (min)", "Status", "Attendees"], rows);
  return { filename: "attendance_report.csv", rowCount: rows.length };
}

export async function generateProgressCsv(): Promise<ReportResult> {
  const res = await axiosInstance.get("/api/teacher/progress-insights");
  const items = (res.data ?? []) as {
    studentName?: string; student: string;
    courseTitle?: string; course: string;
    category: string; severity: string; summary: string; isResolved: boolean;
  }[];
  const rows = items.map((d) => [
    d.studentName ?? d.student, d.courseTitle ?? d.course, d.category, d.severity, d.summary, d.isResolved ? "Yes" : "No",
  ]);
  downloadCsv("student_progress_report.csv", ["Student", "Course", "Category", "Severity", "Summary", "Resolved"], rows);
  return { filename: "student_progress_report.csv", rowCount: rows.length };
}

export async function generateAssignmentCsv(): Promise<ReportResult> {
  const res = await axiosInstance.get("/api/teacher/assignments");
  const items = (res.data ?? []) as {
    title: string; courseTitle: string; dueDate: string;
    submittedCount: number; totalStudents: number; status: string;
  }[];
  const rows = items.map((a) => [
    a.title, a.courseTitle, a.dueDate, String(a.submittedCount), String(a.totalStudents),
    String(a.totalStudents ? Math.round(a.submittedCount / a.totalStudents * 100) : 0) + "%", a.status,
  ]);
  downloadCsv("assignment_report.csv", ["Assignment", "Course", "Due Date", "Submitted", "Total", "Completion %", "Status"], rows);
  return { filename: "assignment_report.csv", rowCount: rows.length };
}

export async function generatePerformanceCsv(): Promise<ReportResult> {
  const res = await axiosInstance.get("/api/teacher/analytics");
  const a = res.data as {
    courseCompletionBreakdown?: { name: string; value: number }[];
    lessonDropoff?: { lesson: string; dropoff: string }[];
  };
  const rows = (a.courseCompletionBreakdown ?? []).map((c) => {
    const drop = (a.lessonDropoff ?? []).find((d) => d.lesson === c.name);
    return [c.name, `${c.value}%`, drop?.dropoff ?? "—"];
  });
  downloadCsv("course_performance_report.csv", ["Course", "Completion %", "Top Drop-off"], rows);
  return { filename: "course_performance_report.csv", rowCount: rows.length };
}
