import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const POST = async (req: NextRequest) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const payload = {
      title: body.title,
      body: body.body,
      channel: body.channel || "IN_APP",
      audience: body.audience || "everyone",
      idempotency_key: body.idempotency_key || "",
    };

    const res = await serverAxiosInstance.post("/notifications/broadcast/", payload, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (res.status === 403) {
      return NextResponse.json(
        { success: false, message: "Only admins can broadcast notifications." },
        { status: 403 }
      );
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { success: false, message: res.data?.detail || "Failed to dispatch broadcast" },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true, data: res.data }, { status: 201 });
  } catch (error) {
    console.error("Admin Broadcast API error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to dispatch broadcast", error: String(error) },
      { status: 500 }
    );
  }
};
