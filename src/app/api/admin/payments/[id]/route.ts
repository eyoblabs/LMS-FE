import { NextRequest, NextResponse } from "next/server";
import { paymentsDb } from "../paymentsData";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const payment = paymentsDb.find((p) => p.id === id);

    if (!payment) {
      return NextResponse.json({ success: false, message: "Payment not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: payment });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Server error", error: String(error) }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const index = paymentsDb.findIndex((p) => p.id === id);

    if (index === -1) {
      return NextResponse.json({ success: false, message: "Payment not found" }, { status: 404 });
    }

    const updates = await req.json();
    paymentsDb[index] = { ...paymentsDb[index], ...updates };

    return NextResponse.json({ success: true, message: "Payment updated", data: paymentsDb[index] });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Update failed", error: String(error) }, { status: 400 });
  }
}
