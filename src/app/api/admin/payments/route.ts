import { NextRequest, NextResponse } from "next/server";
import { paymentsDb, computePaymentStats } from "./paymentsData";
import { PaymentRecord } from "@/types/admin/payments";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase().trim() || "";
    const status = searchParams.get("status") || "ALL";
    const provider = searchParams.get("provider") || "ALL";

    let filtered = [...paymentsDb];

    if (status !== "ALL") {
      filtered = filtered.filter((p) => p.status === status);
    }
    if (provider !== "ALL") {
      filtered = filtered.filter((p) => p.provider === provider);
    }
    if (search) {
      filtered = filtered.filter(
        (p) =>
          p.student.toLowerCase().includes(search) ||
          p.studentEmail.toLowerCase().includes(search) ||
          p.course.toLowerCase().includes(search) ||
          p.providerReference.toLowerCase().includes(search)
      );
    }

    const stats = computePaymentStats();
    return NextResponse.json({
      success: true,
      data: {
        items: filtered,
        total: filtered.length,
        stats,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch payments", error: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const newPayment: PaymentRecord = {
      id: `pay-${Date.now()}`,
      student: body.student,
      studentEmail: body.studentEmail,
      course: body.course,
      purpose: body.purpose || "course",
      provider: body.provider || "chapa",
      providerReference: body.providerReference || `ref-${Date.now()}`,
      amount: Number(body.amount),
      currency: body.currency || "ETB",
      status: body.status || "COMPLETED",
      createdAt: new Date().toISOString(),
    };

    paymentsDb.unshift(newPayment);
    return NextResponse.json({ success: true, data: newPayment }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to create payment", error: String(error) },
      { status: 400 }
    );
  }
}
