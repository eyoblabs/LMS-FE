import { NextRequest, NextResponse } from "next/server";
import { initialPayouts } from "../paymentsAuxData";
import { PayoutRecord } from "@/types/admin/payments";

const payoutsDb: PayoutRecord[] = [...initialPayouts];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase().trim() || "";
    let filtered = payoutsDb;

    if (search) {
      filtered = filtered.filter(
        (p) =>
          p.recipientName.toLowerCase().includes(search) ||
          p.recipientEmail.toLowerCase().includes(search) ||
          p.bankName.toLowerCase().includes(search)
      );
    }
    return NextResponse.json({ success: true, data: filtered });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Error fetching payouts", error: String(error) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const newPayout: PayoutRecord = {
      id: `po-${Date.now()}`,
      recipientName: body.recipientName,
      recipientEmail: body.recipientEmail,
      role: body.role || "Teacher",
      bankName: body.bankName,
      accountNumber: body.accountNumber,
      amount: Number(body.amount),
      currency: body.currency || "ETB",
      status: "PROCESSED",
      processedAt: new Date().toISOString(),
    };
    payoutsDb.unshift(newPayout);
    return NextResponse.json({ success: true, data: newPayout }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Payout failed", error: String(error) }, { status: 400 });
  }
}
