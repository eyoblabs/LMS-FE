import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { parseReviewDetail } from "@/types/gemgami/review";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const res = await serverAxiosInstance.get(`/moderation/queue/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      return NextResponse.json(parseReviewDetail(res.data));
    }

    return NextResponse.json(
      { error: res.data?.detail || "Review item not found" },
      { status: res.status }
    );
  } catch (error: unknown) {
    console.error("Gemgami review item GET error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
