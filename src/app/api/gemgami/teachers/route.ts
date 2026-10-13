import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { parseTeacherApplicant, RawTeacherApplicant } from "@/types/gemgami/teachers";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ count: 0, results: [] });
    }

    const res = await serverAxiosInstance.get("/moderation/teachers/", {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      const rawList: RawTeacherApplicant[] = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.results)
        ? res.data.results
        : [];

      return NextResponse.json({
        count: rawList.length,
        results: rawList.map(parseTeacherApplicant),
      });
    }

    return NextResponse.json({ count: 0, results: [] });
  } catch (error: unknown) {
    console.error("Gemgami Teachers proxy error:", error);
    return NextResponse.json({ count: 0, results: [] });
  }
}
