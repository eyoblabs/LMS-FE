import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { NotificationRecord, NotificationChannel, NotificationStats } from "@/types/admin/notifications";

interface BackendNotification {
  id: string;
  type?: string;
  title: string;
  body: string;
  channel?: string | null;
  is_read?: boolean | null;
  isRead?: boolean | null;
  read_at?: string | null;
  readAt?: string | null;
  created_at?: string | null;
  createdAt?: string | null;
  user_email?: string | null;
  userEmail?: string | null;
}

const mapChannel = (raw?: string | null): NotificationChannel => {
  const ch = (raw || "IN_APP").toUpperCase();
  if (ch === "EMAIL" || ch === "SMS" || ch === "PUSH" || ch === "IN_APP") {
    return ch;
  }
  return "IN_APP";
};

const mapNotification = (item: BackendNotification): NotificationRecord => ({
  id: String(item.id),
  userEmail: item.userEmail || item.user_email || "system@gubaye.et",
  title: item.title,
  body: item.body,
  channel: mapChannel(item.channel),
  isRead: Boolean(item.isRead ?? item.is_read ?? (item.readAt || item.read_at)),
  createdAt: item.createdAt || item.created_at || new Date().toISOString(),
});

export async function GET(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase().trim() || "";
    const channel = searchParams.get("channel") || "ALL";

    const [notifsRes, statsRes] = await Promise.all([
      serverAxiosInstance.get("/notifications/", {
        headers: { Authorization: `Bearer ${token}` },
        params: { scope: "all", page_size: "100" },
        validateStatus: () => true,
      }),
      serverAxiosInstance.get("/notifications/stats/", {
        headers: { Authorization: `Bearer ${token}` },
        validateStatus: () => true,
      }),
    ]);

    if (notifsRes.status === 401) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rawList: BackendNotification[] =
      notifsRes.data?.data || notifsRes.data?.results || [];
    const allRecords = rawList.map(mapNotification);

    let filtered = allRecords;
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

    const unreadCount =
      typeof notifsRes.data?.unreadCount === "number"
        ? notifsRes.data.unreadCount
        : allRecords.filter((n) => !n.isRead).length;

    let stats: NotificationStats;
    if (statsRes.status >= 200 && statsRes.status < 300 && statsRes.data) {
      stats = {
        totalSent: statsRes.data.totalSent ?? allRecords.length,
        emailDelivered: statsRes.data.emailDelivered ?? allRecords.filter((n) => n.channel === "EMAIL").length,
        smsDelivered: statsRes.data.smsDelivered ?? allRecords.filter((n) => n.channel === "SMS").length,
        pushDelivered: statsRes.data.pushDelivered ?? allRecords.filter((n) => n.channel === "PUSH" || n.channel === "IN_APP").length,
        avgOpenRate: statsRes.data.avgOpenRate ?? 0,
      };
    } else {
      const total = allRecords.length;
      const read = allRecords.filter((n) => n.isRead).length;
      stats = {
        totalSent: total,
        emailDelivered: allRecords.filter((n) => n.channel === "EMAIL").length,
        smsDelivered: allRecords.filter((n) => n.channel === "SMS").length,
        pushDelivered: allRecords.filter((n) => n.channel === "PUSH" || n.channel === "IN_APP").length,
        avgOpenRate: total > 0 ? Math.round((read / total) * 1000) / 10 : 0,
      };
    }

    return NextResponse.json({
      success: true,
      data: {
        items: filtered,
        total: filtered.length,
        stats,
        unreadCount,
      },
    });
  } catch (error) {
    console.error("Admin Notifications GET API error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch notifications", error: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const payload = {
      title: body.title,
      body: body.body,
      channel: body.channel || "IN_APP",
    };

    const res = await serverAxiosInstance.post("/notifications/", payload, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status === 401) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { success: false, message: res.data?.detail || res.data?.error || "Failed to dispatch notification" },
        { status: res.status }
      );
    }

    const createdRecord = mapNotification(res.data);
    return NextResponse.json({ success: true, data: createdRecord }, { status: 201 });
  } catch (error) {
    console.error("Admin Notifications POST API error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to dispatch notification", error: String(error) },
      { status: 500 }
    );
  }
}
