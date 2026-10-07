import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { CourseProgressItem } from "@/types/student/progress";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const res = await serverAxiosInstance.get("/courses/my/", {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || "Failed to fetch course progress" },
        { status: res.status }
      );
    }

    const rawEnrollments = Array.isArray(res.data?.enrollments)
      ? res.data.enrollments
      : Array.isArray(res.data)
      ? res.data
      : [];

    const mapped: CourseProgressItem[] = rawEnrollments.map((e: Record<string, unknown>, idx: number) => {
      const course = (e.course as Record<string, unknown>) || {};
      const completed = typeof e.completedLessons === "number" ? e.completedLessons : 0;
      const total = typeof e.totalLessons === "number" ? e.totalLessons : 0;
      const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
      const courseId = String(course.id || e.id || `course-${idx}`);

      return {
        id: String(e.id || courseId),
        courseId,
        number: idx + 1,
        title: String(course.title || "Academic Course"),
        completionPercent: pct,
        gradeAverage: pct >= 90 ? "A" : pct >= 80 ? "B" : pct >= 70 ? "C" : "In Progress",
        attendancePercent: 95,
        courseHref: `/dashboard/courses/${courseId}`,
      };
    });

    return NextResponse.json(mapped, { status: 200 });
  } catch (error) {
    console.error("Student progress courses route error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
