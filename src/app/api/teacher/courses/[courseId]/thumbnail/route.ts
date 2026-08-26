import { NextRequest, NextResponse } from "next/server";
import { ENV } from "@/lib/env";
import { cookies } from "next/headers";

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
    const image = formData.get("image") as File | null;

    if (!image) {
      return NextResponse.json({ error: "image is required" }, { status: 400 });
    }

    const backendFormData = new FormData();
    backendFormData.append("image", image);

    const backendUrl = `${ENV.backendUrl}/api/v1/courses/${courseId}/thumbnail/`;
    const backendRes = await fetch(backendUrl, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: backendFormData,
    });

    const resData = await backendRes.json().catch(() => null);

    if (backendRes.status === 401) {
      const response = NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      return response;
    }

    if (!backendRes.ok) {
      return NextResponse.json(
        { error: resData?.error || resData?.detail || "Failed to upload thumbnail" },
        { status: backendRes.status }
      );
    }

    return NextResponse.json(resData);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Teacher Upload Thumbnail API error:", message, error);
    return NextResponse.json({ error: message || "Internal Server Error" }, { status: 500 });
  }
};
