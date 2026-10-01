import { NextRequest, NextResponse } from "next/server";

/**
 * Invoices sub-view placeholder.
 * The backend does not yet have a dedicated invoices model;
 * return an empty list so the UI renders gracefully.
 */
export async function GET(_req: NextRequest) {
  return NextResponse.json({ success: true, data: [] });
}
