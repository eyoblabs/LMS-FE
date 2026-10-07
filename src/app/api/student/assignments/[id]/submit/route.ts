import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    if (!id) {
      return NextResponse.json({ error: "Assignment ID is required" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Read form data (file or text)
    const formData = await req.formData();
    const courseId = req.nextUrl.searchParams.get("courseId") || formData.get("courseId")?.toString();

    // If courseId is known, submit directly to course assignments endpoint
    if (courseId) {
      const res = await serverAxiosInstance.post(
        `/courses/${courseId}/assignments/${id}/submit/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
          validateStatus: () => true,
        }
      );
      return NextResponse.json(res.data, { status: res.status });
    }

    // Otherwise retrieve active course enrollments to find matching course
    const enrollRes = await serverAxiosInstance.get("/courses/my/", {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });
    const enrollments = enrollRes.data?.enrollments || enrollRes.data || [];
    for (const e of enrollments) {
      const cId = e.course?.id || e.id;
      if (!cId) continue;
      const submitRes = await serverAxiosInstance.post(
        `/courses/${cId}/assignments/${id}/submit/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
          validateStatus: () => true,
        }
      );
      if (submitRes.status >= 200 && submitRes.status < 300) {
        return NextResponse.json(submitRes.data, { status: submitRes.status });
      }
    }

    return NextResponse.json(
      { error: "Could not submit assignment for course" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Assignment submission proxy error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
