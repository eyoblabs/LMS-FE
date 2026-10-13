import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; action: string }> }
) {
  try {
    const { id, action } = await params;
    if (action !== "approve" && action !== "reject") {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let body: Record<string, unknown> = {};
    try {
      body = await req.json();
    } catch {
      // Body is optional on approve
    }

    // Django expects action: "reject" and rejection_reason if reject
    const payload = action === "reject"
      ? { action: "reject", rejection_reason: body.rejectionReason || body.rejection_reason || body.reason || "Credentials could not be verified." }
      : { action: "approve" };

    const res = await serverAxiosInstance.post(
      `/moderation/teachers/${id}/${action}/`,
      payload,
      {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }
    );

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json(res.data ?? { success: true });
    }

    return NextResponse.json(
      { error: res.data?.error || res.data?.detail || "Action failed" },
      { status: res.status }
    );
  } catch (error: unknown) {
    console.error("Teacher moderation action error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
