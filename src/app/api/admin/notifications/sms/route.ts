import { NextResponse } from "next/server";
import { initialSmsBroadcasts } from "../notificationsAuxData";

export async function GET() {
  return NextResponse.json({ success: true, data: initialSmsBroadcasts });
}
