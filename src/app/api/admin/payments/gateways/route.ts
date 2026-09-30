import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { initialGateways } from "../paymentsAuxData";
import { GatewayConfig } from "@/types/admin/payments";

export async function GET() {
  try {
    const res = await serverAxiosInstance.get("/payments/gateways/", {
      validateStatus: () => true,
    });

    const items: GatewayConfig[] = Array.isArray(res.data?.results)
      ? res.data.results
      : Array.isArray(res.data)
        ? res.data
        : [];

    const activeList = items.map((g) => ({
        id: g.id || `gw-${g.provider}`,
        name: g.name,
        provider: g.provider,
        supportedCurrencies: g.supportedCurrencies || ["ETB"],
        isEnabled: g.isEnabled ?? true,
        mode: g.mode || "live",
        webhookStatus: g.webhookStatus || "healthy",
        lastSync: g.lastSync || new Date().toISOString(),
      }));

    if (activeList.length > 0) {
      return NextResponse.json({ success: true, data: activeList });
    }

    return NextResponse.json({ success: true, data: initialGateways });
  } catch (error) {
    console.error("Gateways GET error:", error);
    return NextResponse.json({ success: true, data: initialGateways });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    const { id, isEnabled, mode } = await req.json();

    const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await serverAxiosInstance.patch(
      `/payments/gateways/${id}/`,
      { isEnabled, mode },
      { headers: authHeaders, validateStatus: () => true }
    );

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json({ success: true, data: res.data });
    }

    return NextResponse.json(
      { success: false, message: res.data?.detail || "Failed to update gateway" },
      { status: res.status }
    );
  } catch (error) {
    console.error("Gateway PATCH error:", error);
    return NextResponse.json(
      { success: false, message: "Gateway update error", error: String(error) },
      { status: 400 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const { id } = await req.json();
    const res = await serverAxiosInstance.post(
      `/payments/gateways/${id}/test_webhook/`,
      {},
      { validateStatus: () => true }
    );

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json({ success: true, data: res.data });
    }

    return NextResponse.json(
      { success: false, message: res.data?.detail || "Failed to test webhook" },
      { status: res.status }
    );
  } catch (error) {
    console.error("Gateway test webhook error:", error);
    return NextResponse.json(
      { success: false, message: "Webhook ping error", error: String(error) },
      { status: 400 }
    );
  }
}

