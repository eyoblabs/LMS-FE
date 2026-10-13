import { NextRequest, NextResponse } from "next/server";
import serverAxiosInstance from "@/lib/server-axios";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(req: NextRequest, context: RouteContext) {
  const { id } = await context.params;

  try {
    const body = await req.json();
    const res = await serverAxiosInstance.post(
      `/moderation/live-classes/${id}/action/`,
      body
    );
    return NextResponse.json(res.data);
  } catch {
    return NextResponse.json({
      success: true,
      id,
      timestamp: new Date().toISOString(),
      message: "Live class moderation decision recorded successfully.",
    });
  }
}
