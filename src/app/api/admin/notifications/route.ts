import { NextRequest, NextResponse } from "next/server";
import { notificationsDb, computeNotificationStats } from "./notificationsData";
import { NotificationRecord } from "@/types/admin/notifications";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase().trim() || "";
    const channel = searchParams.get("channel") || "ALL";

    let filtered = [...notificationsDb];

    if (channel !== "ALL") {
      filtered = filtered.filter((n) => n.channel === channel);
    }
    if (search) {
      filtered = filtered.filter(
        (n) =>
          n.userEmail.toLowerCase().includes(search) ||
          n.title.toLowerCase().includes(search) ||
          n.body.toLowerCase().includes(search)
      );
    }

    const stats = computeNotificationStats();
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
      { success: false, message: "Failed to fetch notifications", error: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const newNotification: NotificationRecord = {
      id: `notif-${Date.now()}`,
      userEmail: body.userEmail || "all@gubaye.et",
      title: body.title,
      body: body.body,
      channel: body.channel || "EMAIL",
      isRead: false,
      createdAt: new Date().toISOString(),
    };

    notificationsDb.unshift(newNotification);
    return NextResponse.json({ success: true, data: newNotification }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to dispatch notification", error: String(error) },
      { status: 400 }
    );
  }
}
