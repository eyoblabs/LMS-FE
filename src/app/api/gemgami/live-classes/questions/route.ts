import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { parseLiveQuestion, RawLiveQuestionItem } from "@/types/gemgami/liveQuestions";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ count: 0, results: [] });
    }

    const { searchParams } = new URL(req.url);
    const session = searchParams.get("session");
    const status = searchParams.get("status");

    const params: Record<string, string> = {};
    if (session) params.session = session;
    if (status && status !== "all") params.status = status;

    const res = await serverAxiosInstance.get("/virtual-gubae/questions/", {
      params,
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      const rawList: RawLiveQuestionItem[] = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.results)
        ? res.data.results
        : [];

      return NextResponse.json({
        count: rawList.length,
        results: rawList.map(parseLiveQuestion),
      });
    }

    return NextResponse.json({ count: 0, results: [] });
  } catch (error: unknown) {
    console.error("Gemgami live questions error:", error);
    return NextResponse.json({ count: 0, results: [] });
  }
}
