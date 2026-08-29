import { NextRequest, NextResponse } from "next/server";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { cookies } from "next/headers";
import { firstFieldError } from "@/lib/proxy-errors";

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

    const res = await serverAxiosInstance.post(
      `/courses/${courseId}/lessons/${lessonId}/upload/`,
      backendFormData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
        validateStatus: () => true,
      }
    );

    if (res.status === 401) {
      const response = NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.error || res.data?.detail || "Failed to upload file" },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Teacher Upload Lesson API error:", message, error);
    return NextResponse.json({ error: message || "Internal Server Error" }, { status: 500 });
  }
};
