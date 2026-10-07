import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { StudentLiveClassItem, LiveClassesStats, LiveClassStatusBadge } from "@/types/student";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // First try student dashboard aggregate which contains upcoming classes and metrics
    const dashRes = await serverAxiosInstance.get("/student/dashboard/", {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (dashRes.status === 200 && dashRes.data) {
      const rawClasses = dashRes.data.upcoming_classes || dashRes.data.upcomingClasses || [];
      const metrics = dashRes.data.metrics || {};

      const parseBadge = (badge: unknown, isLive: boolean): LiveClassStatusBadge => {
        if (isLive) return "LIVE NOW";
        const b = String(badge || "").toUpperCase();
        if (b.includes("STARTING") || b.includes("SOON")) return "STARTING SOON";
        if (b.includes("LIVE")) return "LIVE NOW";
        if (b.includes("COMPLET") || b.includes("ENDED")) return "COMPLETED";
        return "UPCOMING";
      };

      const classes: StudentLiveClassItem[] = Array.isArray(rawClasses)
        ? rawClasses.map((s: Record<string, unknown>, idx: number) => ({
            id: String(s.id || `live-${idx}`),
            title: String(s.title || s.topic || "Live Theological Session"),
            moduleSubtitle: String(s.moduleSubtitle || s.courseName || "Classroom Session"),
            teacherName: String(s.teacherName || s.hostName || "Instructor"),
            location: "Virtual Classroom",
            scheduledDateLabel: String(s.dayLabel || s.date || "Scheduled"),
            scheduledTimeLabel: String(s.timeLabel || s.time || "TBD"),
            durationLabel: `${s.durationMinutes || 60} min`,
            statusBadge: parseBadge(s.badge, Boolean(s.isLive)),
            roomIsOpen: Boolean(s.isLive || s.canJoin),
            canJoin: Boolean(s.canJoin || s.isLive),
            roomUrl: `/dashboard/live-classes/${s.id || idx}`,
          }))
        : [];

      const stats: LiveClassesStats = {
        classesToday: classes.filter((c) => c.scheduledDateLabel.toLowerCase().includes("today")).length,
        classesThisWeek: classes.length,
        attendancePercent: typeof metrics.attendance_percent === "number" ? metrics.attendance_percent : 0,
      };

      return NextResponse.json({ classes, stats });
    }

    return NextResponse.json({
      classes: [],
      stats: { classesToday: 0, classesThisWeek: 0, attendancePercent: 0 },
    });
  } catch (error) {
    console.error("Student Live Classes proxy error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
