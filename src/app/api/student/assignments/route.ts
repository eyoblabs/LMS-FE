import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import {
  assignmentStatus,
  fetchCourseAssignments,
  studentCourseRefs,
} from "@/lib/assignments/studentAssignmentProxy";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const token = (await cookies()).get(ENV.jwtCookieName)?.value;
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const headers = { Authorization: `Bearer ${token}` };
    const courses = await studentCourseRefs(headers);
    const nested = await Promise.all(
      courses.map(async (course) => {
        const items = await fetchCourseAssignments(course.id, headers);
        return items.map((a) => {
          const { statusLabel, isCompleted } = assignmentStatus(a);
          return {
            id: String(a.id),
            courseId: course.id,
            title: String(a.title || "Assignment"),
            statusLabel,
            isCompleted,
          };
        });
      }),
    );

    return NextResponse.json(
      nested.flat().map((item, i) => ({ ...item, orderNumber: i + 1 })),
    );
  } catch (error: unknown) {
    console.error("Student Assignments proxy error:", error);
    return NextResponse.json([]);
  }
}
