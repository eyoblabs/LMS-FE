import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

interface BackendChoice {
  id: string;
  text: string;
  order?: number;
}

interface BackendQuestion {
  id: string;
  text: string;
  order?: number;
  question_type?: string;
  choices?: BackendChoice[];
}

interface BackendAttempt {
  id: string;
  quiz?: string;
  attempt_number?: number;
  started_at?: string;
  expires_at?: string;
  questions?: BackendQuestion[];
}

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id: quizId } = await ctx.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const headers = { Authorization: `Bearer ${token}` };

    // 1. Check if there is already an active (unsubmitted) attempt
    let attemptRes = await serverAxiosInstance.get(
      `/assessments/attempts/current/${quizId}/`,
      { headers, validateStatus: () => true }
    );

    // 2. If no active attempt found, start a new one
    if (attemptRes.status === 404) {
      const startRes = await serverAxiosInstance.post(
        `/assessments/attempts/start/${quizId}/`,
        {},
        { headers, validateStatus: () => true }
      );

      if (startRes.status === 201) {
        attemptRes = startRes;
      } else if (startRes.status === 409) {
        // Race condition: attempt was just started
        attemptRes = await serverAxiosInstance.get(
          `/assessments/attempts/current/${quizId}/`,
          { headers, validateStatus: () => true }
        );
      } else {
        const errorDetail =
          startRes.data?.detail ||
          startRes.data?.error ||
          "Could not start assessment session.";
        return NextResponse.json(
          { error: errorDetail },
          { status: startRes.status }
        );
      }
    }

    if (attemptRes.status < 200 || attemptRes.status >= 300) {
      const errorDetail =
        attemptRes.data?.detail ||
        attemptRes.data?.error ||
        "Failed to load assessment session.";
      return NextResponse.json(
        { error: errorDetail },
        { status: attemptRes.status }
      );
    }

    const attemptData = (attemptRes.data || {}) as BackendAttempt;
    const backendQuestions: BackendQuestion[] = Array.isArray(
      attemptData.questions
    )
      ? attemptData.questions
      : [];

    const mappedQuestions = backendQuestions.map((q, idx) => ({
      id: String(q.id),
      number: idx + 1,
      text: q.text,
      options: (q.choices || []).map((c, cIdx) => ({
        id: String(c.id),
        label: String.fromCharCode(65 + cIdx),
        text: c.text,
      })),
    }));

    // Calculate time remaining in seconds
    let timeRemainingSeconds = 1200; // default 20 minutes
    if (attemptData.expires_at) {
      const expiry = new Date(attemptData.expires_at).getTime();
      const diffSec = Math.floor((expiry - Date.now()) / 1000);
      timeRemainingSeconds = Math.max(0, diffSec);
    }

    return NextResponse.json({
      assessmentId: quizId,
      attemptId: attemptData.id,
      attemptNumber: attemptData.attempt_number || 1,
      totalQuestions: mappedQuestions.length,
      currentPage: 1,
      timeRemainingSeconds,
      questions: mappedQuestions,
      selectedAnswers: {},
    });
  } catch (error: unknown) {
    console.error("Student Assessment session proxy error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
