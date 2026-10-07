import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const quizId = body.quizId || body.assessmentId;
    const answers = body.answers || {};

    if (!quizId) {
      return NextResponse.json({ error: "Quiz ID is required" }, { status: 400 });
    }

    const res = await serverAxiosInstance.post(
      `/assessments/attempts/current/${quizId}/submit/`,
      { answers },
      {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }
    );

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || res.data?.error || "Assessment submission failed" },
        { status: res.status }
      );
    }

    return NextResponse.json(res.data, { status: 200 });
  } catch (error) {
    console.error("Assessment submit proxy error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
