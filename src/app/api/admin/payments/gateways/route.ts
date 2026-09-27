import { NextRequest, NextResponse } from "next/server";
import { initialGateways } from "../paymentsAuxData";
import { GatewayConfig } from "@/types/admin/payments";

const gatewaysDb: GatewayConfig[] = [...initialGateways];

export async function GET() {
  return NextResponse.json({ success: true, data: gatewaysDb });
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, isEnabled, mode } = await req.json();
    const index = gatewaysDb.findIndex((g) => g.id === id);

    if (index === -1) {
      return NextResponse.json({ success: false, message: "Gateway not found" }, { status: 404 });
    }

    if (isEnabled !== undefined) gatewaysDb[index].isEnabled = isEnabled;
    if (mode !== undefined) gatewaysDb[index].mode = mode;
    gatewaysDb[index].lastSync = new Date().toISOString();

    return NextResponse.json({ success: true, data: gatewaysDb[index] });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Gateway update error", error: String(error) }, { status: 400 });
  }
}
