import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(req: NextRequest, context: RouteContext) {
  const { id } = await context.params;

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post(
      `/moderation/discussions/${id}/action/`,
      body,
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
    console.error("Discussion moderation action error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
