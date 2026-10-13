import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

interface RawNotification {
  id: string;
  type?: string;
  title: string;
  body?: string;
  message?: string;
  is_read?: boolean;
  isRead?: boolean;
  created_at?: string;
  createdAt?: string;
}

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ results: [], total: 0 });
    }

    const res = await serverAxiosInstance.get("/notifications/", {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      const rawList: RawNotification[] = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.results)
        ? res.data.results
        : [];

      const mapped = rawList.map((n) => ({
        id: n.id,
        title: n.title,
        message: n.body || n.message || "",
        type: n.type || "review",
        isRead: Boolean(n.isRead ?? n.is_read ?? false),
        timestamp: n.createdAt || n.created_at || new Date().toISOString(),
      }));

      return NextResponse.json({ results: mapped, total: mapped.length });
    }

    return NextResponse.json({ results: [], total: 0 });
  } catch (error: unknown) {
    console.error("Gemgami notifications proxy error:", error);
    return NextResponse.json({ results: [], total: 0 });
  }
}
