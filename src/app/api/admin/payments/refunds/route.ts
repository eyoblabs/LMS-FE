import { NextRequest, NextResponse } from "next/server";

/**
 * Refunds sub-view placeholder.
 * The backend does not yet have a dedicated refunds model;
 * return an empty list so the UI renders gracefully.
 */
export async function GET() {
  return NextResponse.json({ success: true, data: [] });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // TODO: Forward to backend refund endpoint when available
    return NextResponse.json(
      { success: false, message: "Refunds are not yet supported by the backend." },
      { status: 501 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Refund processing failed", error: String(error) },
      { status: 400 }
    );
  }
}
