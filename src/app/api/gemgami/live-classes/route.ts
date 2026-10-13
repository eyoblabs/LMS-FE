import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { GemgamiLiveClassItem, LiveClassesResponse } from "@/types/gemgami/liveClasses";

export const dynamic = "force-dynamic";

interface RawLiveSession {
  id: string;
  title: string;
  description?: string;
  scheduled_at?: string;
  scheduledAt?: string;
  status: "scheduled" | "live" | "completed" | "cancelled" | "pending" | "approved" | "rejected";
  webrtc_room_id?: string;
  roomName?: string;
  teacher?: {
    full_name?: string;
    name?: string;
    email?: string;
    avatar?: string | null;
  };
}

function parseSession(raw: RawLiveSession): GemgamiLiveClassItem {
  let mappedStatus: "live" | "pending" | "approved" | "rejected" = "pending";
  if (raw.status === "live") mappedStatus = "live";
  else if (raw.status === "scheduled" || raw.status === "approved" || raw.status === "completed") {
    mappedStatus = "approved";
  }

  const instructorName =
    raw.teacher?.full_name || raw.teacher?.name || raw.teacher?.email || "Instructor";

  return {
    id: raw.id,
    title: raw.title,
    description: raw.description || "Live virtual gubae class session",
    category: "Virtual Gubae",
    instructorName,
    instructorTitle: "Course Instructor",
    instructorAvatar: raw.teacher?.avatar || null,
    scheduledAt: raw.scheduledAt || raw.scheduled_at || new Date().toISOString(),
    durationMinutes: 60,
    expectedStudents: 30,
    status: mappedStatus,
    roomName: raw.roomName || raw.webrtc_room_id,
    theologicalObjectives: ["Doctrinal comprehension", "Live dialogue with scholar"],
    materialsUrl: null,
    committeeNotes: null,
  };
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const filter = searchParams.get("filter") || "all";
  const search = (searchParams.get("search") || "").toLowerCase().trim();

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json<LiveClassesResponse>({
        results: [],
        total: 0,
        counts: { all: 0, pending: 0, live: 0, upcoming: 0, approved: 0 },
      });
    }

    const res = await serverAxiosInstance.get("/virtual-gubae/sessions/", {
      params: { search },
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      const rawList: RawLiveSession[] = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.results)
        ? res.data.results
        : [];

      let items = rawList.map(parseSession);

      if (filter === "pending") items = items.filter((x) => x.status === "pending");
      else if (filter === "live") items = items.filter((x) => x.status === "live");
      else if (filter === "approved") items = items.filter((x) => x.status === "approved");

      const payload: LiveClassesResponse = {
        results: items,
        total: items.length,
        counts: {
          all: items.length,
          pending: items.filter((x) => x.status === "pending").length,
          live: items.filter((x) => x.status === "live").length,
          upcoming: items.filter((x) => x.status === "approved").length,
          approved: items.filter((x) => x.status === "approved").length,
        },
      };

      return NextResponse.json(payload);
    }

    return NextResponse.json<LiveClassesResponse>({
      results: [],
      total: 0,
      counts: { all: 0, pending: 0, live: 0, upcoming: 0, approved: 0 },
    });
  } catch (error: unknown) {
    console.error("Gemgami live classes proxy error:", error);
    return NextResponse.json<LiveClassesResponse>({
      results: [],
      total: 0,
      counts: { all: 0, pending: 0, live: 0, upcoming: 0, approved: 0 },
    });
  }
}
