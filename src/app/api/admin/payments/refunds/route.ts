import { NextRequest, NextResponse } from "next/server";
import { initialRefunds } from "../paymentsAuxData";
import { RefundRecord } from "@/types/admin/payments";

const refundsDb: RefundRecord[] = [...initialRefunds];

export async function GET() {
  return NextResponse.json({ success: true, data: refundsDb });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const newRefund: RefundRecord = {
      id: `ref-${Date.now()}`,
      paymentId: body.paymentId,
      customerName: body.customerName,
      amount: Number(body.amount),
      currency: body.currency || "ETB",
      reason: body.reason,
      status: "APPROVED",
      requestedAt: new Date().toISOString(),
    };
    refundsDb.unshift(newRefund);
    return NextResponse.json({ success: true, data: newRefund }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Refund processing failed", error: String(error) }, { status: 400 });
  }
}
