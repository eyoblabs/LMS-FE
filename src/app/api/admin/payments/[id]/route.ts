import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: RouteParams) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const res = await serverAxiosInstance.get(`/payments/payments/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 404) {
      return NextResponse.json({ success: false, message: "Payment not found" }, { status: 404 });
    }

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json({ success: true, data: res.data });
    }

    return NextResponse.json(
      { success: false, message: res.data?.detail || "Failed to fetch payment" },
      { status: res.status }
    );
  } catch (error) {
    return NextResponse.json({ success: false, message: "Server error", error: String(error) }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: RouteParams) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const updates = await req.json();

    const res = await serverAxiosInstance.patch(`/payments/payments/${id}/`, updates, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 404) {
      return NextResponse.json({ success: false, message: "Payment not found" }, { status: 404 });
    }

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json({ success: true, message: "Payment updated", data: res.data });
    }

    return NextResponse.json(
      { success: false, message: res.data?.detail || "Update failed" },
      { status: res.status }
    );
  } catch (error) {
    return NextResponse.json({ success: false, message: "Update failed", error: String(error) }, { status: 400 });
  }
}
