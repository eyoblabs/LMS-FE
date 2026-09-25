import { NextResponse } from "next/server";
import { initialPushBroadcasts } from "../notificationsAuxData";

export async function GET() {
  return NextResponse.json({ success: true, data: initialPushBroadcasts });
}
