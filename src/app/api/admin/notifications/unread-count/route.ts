import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export async function GET(_req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const res = await serverAxiosInstance.get("/notifications/unread-count/", {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json({ count: 0 });
    }

    return NextResponse.json({ count: res.data?.count ?? 0 });
  } catch (error: unknown) {
    console.error("Admin Unread Count API error:", error);
    return NextResponse.json({ count: 0 });
  }
}
