import { NextRequest, NextResponse } from "next/server";

/**
 * Payouts sub-view placeholder.
 * The backend does not yet have a dedicated payouts model;
 * return an empty list so the UI renders gracefully.
 */
export async function GET(_req: NextRequest) {
  return NextResponse.json({ success: true, data: [] });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // TODO: Forward to backend payout endpoint when available
    return NextResponse.json(
      { success: false, message: "Payouts are not yet supported by the backend." },
      { status: 501 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Payout failed", error: String(error) },
      { status: 400 }
    );
  }
}
