import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const { courseId } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await serverAxiosInstance.post(
      `/courses/${courseId}/unpublish/`,
      {},
      { headers, validateStatus: () => true }
    );

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json({ success: true, course: res.data }, { status: 200 });
    }

    return NextResponse.json(
      { error: res.data?.detail || res.data?.error || "Failed to unpublish course" },
      { status: res.status }
    );
  } catch (error: unknown) {
    console.error("Admin Course Unpublish API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
