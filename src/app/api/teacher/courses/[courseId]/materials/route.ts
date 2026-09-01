import { NextRequest, NextResponse } from "next/server";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { cookies } from "next/headers";
import { firstFieldError } from "@/lib/proxy-errors";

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
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "file is required" }, { status: 400 });
    }

    const kind = (formData.get("kind") as string | null) || "other";

    const backendFormData = new FormData();
    backendFormData.append("file", file);
    backendFormData.append("kind", kind);

    const res = await serverAxiosInstance.post(`/courses/${courseId}/materials/`, backendFormData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      const response = NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      return response;
    }

    if (res.status < 200 || res.status >= 300) {
      const firstError = firstFieldError(res.data);
      return NextResponse.json(
        { error: firstError || res.data?.error || res.data?.detail || "Failed to upload material" },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data, { status: res.status });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Teacher Upload Course Material API error:", message, error);
    return NextResponse.json({ error: message || "Internal Server Error" }, { status: 500 });
  }
};
