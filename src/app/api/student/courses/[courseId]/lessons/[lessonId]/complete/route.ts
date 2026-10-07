import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ courseId: string; lessonId: string }>;
}

export async function POST(req: NextRequest, context: RouteContext) {
  try {
    const { courseId, lessonId } = await context.params;
    if (!courseId || !lessonId) {
      return NextResponse.json({ error: "Missing course or lesson ID" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const res = await serverAxiosInstance.post(
      `/courses/${courseId}/lessons/${lessonId}/complete/`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }
    );

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || "Failed to mark lesson complete" },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data, { status: 200 });
  } catch (error) {
    console.error("Complete lesson proxy error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { courseId, lessonId } = await context.params;
    if (!courseId || !lessonId) {
      return NextResponse.json({ error: "Missing course or lesson ID" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const res = await serverAxiosInstance.delete(
      `/courses/${courseId}/lessons/${lessonId}/complete/`,
      {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }
    );

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || "Failed to uncomplete lesson" },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data, { status: 200 });
  } catch (error) {
    console.error("Uncomplete lesson proxy error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
