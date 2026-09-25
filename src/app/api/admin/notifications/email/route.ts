import { NextResponse } from "next/server";
import { initialEmailCampaigns } from "../notificationsAuxData";

export async function GET() {
  return NextResponse.json({ success: true, data: initialEmailCampaigns });
}
