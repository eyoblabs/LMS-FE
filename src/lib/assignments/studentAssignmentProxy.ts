import serverAxiosInstance from "@/lib/server-axios";
import { StudentAssignmentDetail } from "@/types/student";

export type AuthHeaders = { Authorization: string };

export interface StudentCourseRef {
  id: string;
  title: string;
  instructorName: string;
}

export function unwrapList(data: unknown): Record<string, unknown>[] {
  if (Array.isArray(data)) return data as Record<string, unknown>[];
  if (data && typeof data === "object") {
    const nested = data as { data?: unknown; results?: unknown };
    if (Array.isArray(nested.data)) return nested.data as Record<string, unknown>[];
    if (Array.isArray(nested.results)) return nested.results as Record<string, unknown>[];
  }
  return [];
}

export async function studentCourseRefs(headers: AuthHeaders): Promise<StudentCourseRef[]> {
  const res = await serverAxiosInstance.get("/courses/my/", {
    headers,
    validateStatus: () => true,
  });
  const source = Array.isArray((res.data as { enrollments?: unknown })?.enrollments)
    ? ((res.data as { enrollments: Record<string, unknown>[] }).enrollments)
    : unwrapList(res.data);

  return source
    .map((e) => {
      const course = (e.course as Record<string, unknown> | undefined) || e;
      return {
        id: String(course.id || e.id || ""),
        title: String(course.title || ""),
        instructorName: String(course.teacherName || course.instructorName || e.teacherName || ""),
      };
    })
    .filter((c) => c.id);
}

function str(value: unknown, fallback = ""): string {
  return value == null ? fallback : String(value);
}

export function assignmentStatus(a: Record<string, unknown>): {
  status: StudentAssignmentDetail["status"];
  statusLabel: string;
  isCompleted: boolean;
} {
  const raw = str(a.status || a.submissionStatus).toLowerCase();
  const score = a.score ?? a.grade ?? a.myScore;
  const max = Number(a.maxScore ?? a.totalPoints ?? 100);
  if (score != null || raw.includes("grad")) {
    return {
      status: "Graded",
      statusLabel: `Graded · ${score ?? 0} / ${max}`,
      isCompleted: true,
    };
  }
  if (raw.includes("submit")) {
    return { status: "Submitted", statusLabel: "Submitted · Awaiting grade", isCompleted: true };
  }
  if (raw.includes("late") || a.isOverdue) {
    return { status: "Late", statusLabel: "Overdue", isCompleted: false };
  }
  const due = a.dueDate ?? a.due_date;
  return {
    status: "In progress",
    statusLabel: due ? `Due ${new Date(String(due)).toLocaleDateString()}` : "Active",
    isCompleted: false,
  };
}

export function mapStudentAssignmentDetail(
  a: Record<string, unknown>,
  meta: StudentCourseRef,
): StudentAssignmentDetail {
  const due = str(a.dueDate ?? a.due_date);
  const { status } = assignmentStatus(a);
  const rubric = Array.isArray(a.rubric) ? a.rubric : [];
  const score = a.score ?? a.grade ?? a.myScore;
  const max = Number(a.maxScore ?? a.totalPoints ?? 100);
  return {
    id: str(a.id),
    courseId: meta.id,
    title: str(a.title, "Assignment"),
    courseTitle: meta.title,
    instructorName: str(a.instructorName || a.teacherName, meta.instructorName || "—"),
    totalPoints: max,
    dueDate: due,
    dueLabel: due ? new Date(due).toLocaleString() : "",
    instructions: str(a.description || a.instructions),
    status,
    scoreText: score != null ? `${score} / ${max}` : undefined,
    rubric: rubric.map((r: { id?: string; title?: string; points?: number }, i: number) => ({
      id: String(r.id || i),
      title: String(r.title || "Criterion"),
      points: Number(r.points || 0),
    })),
  };
}

export async function fetchCourseAssignments(courseId: string, headers: AuthHeaders) {
  const res = await serverAxiosInstance.get(`/courses/${courseId}/assignments/`, {
    headers,
    validateStatus: () => true,
  });
  return unwrapList(res.data);
}

export async function fetchAssignmentById(
  assignmentId: string,
  headers: AuthHeaders,
  courseId?: string | null,
): Promise<StudentAssignmentDetail | null> {
  const courses = await studentCourseRefs(headers);
  const scoped = courseId ? courses.filter((c) => c.id === courseId) : courses;
  const targets = scoped.length ? scoped : courses;

  for (const course of targets) {
    const detail = await serverAxiosInstance.get(
      `/courses/${course.id}/assignments/${assignmentId}/`,
      { headers, validateStatus: () => true },
    );
    if (detail.status >= 200 && detail.status < 300 && detail.data && typeof detail.data === "object") {
      return mapStudentAssignmentDetail(detail.data as Record<string, unknown>, course);
    }
    const listed = await fetchCourseAssignments(course.id, headers);
    const match = listed.find((a) => String(a.id) === assignmentId);
    if (match) return mapStudentAssignmentDetail(match, course);
  }
  return null;
}
