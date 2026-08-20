import { NextRequest, NextResponse } from "next/server";
import { ENV } from "@/lib/env";
import { cookies } from "next/headers";

export const maxDuration = 300; // 5 minutes max duration for large file uploads

export const POST = async (
  req: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) => {
  try {
    const { courseId } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const lessonId = formData.get("lessonId") as string;
    const file = formData.get("file") as File;

    if (!lessonId || !file) {
      return NextResponse.json({ error: "lessonId and file are required" }, { status: 400 });
    }

    const backendFormData = new FormData();
    backendFormData.append("file", file);

    const backendUrl = `${ENV.backendUrl}/api/v1/courses/${courseId}/lessons/${lessonId}/upload/`;
    const backendRes = await fetch(backendUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: backendFormData,
    });

    const resData = await backendRes.json().catch(() => null);

    if (backendRes.status === 401) {
      const response = NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      response.cookies.delete(ENV.jwtCookieName);
      response.cookies.delete(ENV.refreshTokenCookieName);
      return response;
    }

    if (!backendRes.ok) {
      return NextResponse.json(
        { error: resData?.error || resData?.detail || "Failed to upload file" },
        { status: backendRes.status }
      );
    }

    return NextResponse.json(resData);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Teacher Upload Lesson API error:", message, error);
    return NextResponse.json({ error: message || "Internal Server Error" }, { status: 500 });
  }
};
