import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    const res = await serverAxiosInstance.post(
      `/moderation/queue/${id}/review/`,
      body,
      {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }
    );

    if (res.status >= 200 && res.status < 300) {
      // If approved and content is a course, trigger course approval pipeline
      if (body.status === "approved" && res.data?.object_id) {
        const typeName = res.data?.content_type_name?.toLowerCase();
        if (typeName === "course") {
          try {
            await serverAxiosInstance.post(
              `/courses/${res.data.object_id}/approve/`,
              {},
              { headers: { Authorization: `Bearer ${token}` } }
            );
          } catch {
            // Course approval endpoint may have already been triggered by signal
          }
        }
      }

      return NextResponse.json(res.data ?? { success: true });
    }

    return NextResponse.json(
      { error: res.data?.detail || "Failed to submit theological review decision" },
      { status: res.status }
    );
  } catch (error: unknown) {
    console.error("Gemgami review submission error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
