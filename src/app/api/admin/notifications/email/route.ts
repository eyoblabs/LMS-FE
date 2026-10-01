import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { EmailCampaign } from "@/types/admin/notifications";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const res = await serverAxiosInstance.get("/notifications/campaigns/", {
      headers: { Authorization: `Bearer ${token}` },
      params: { channel: "EMAIL" },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json({ success: true, data: [] });
    }

    const data: EmailCampaign[] = res.data?.data || [];
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Admin Email Campaigns GET API error:", error);
    return NextResponse.json({ success: true, data: [] });
  }
}
