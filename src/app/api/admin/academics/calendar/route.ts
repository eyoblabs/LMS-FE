import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { AcademicCalendarEvent, AcademicCalendarStats } from "@/types/admin/calendar";

export const dynamic = "force-dynamic";

interface BackendHoliday {
  key: string;
  name: string;
  description?: string;
  ethiopian?: { year: number; month: number; month_name?: string; day: number };
  gregorian?: { year: number; month: number; day: number; formatted?: string } | string;
}

interface BackendCohort {
  id: string;
  name: string;
  nameAmharic?: string;
  startsAt?: string;
  endsAt?: string;
}

const customEvents: AcademicCalendarEvent[] = [];

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

    let holidays: BackendHoliday[] = [];
    let cohorts: BackendCohort[] = [];

    try {
      const holRes = await serverAxiosInstance.get("/liturgical-calendar/holidays/?eth_year=2019&christian_only=true", {
        headers: authHeaders,
        validateStatus: () => true,
      });
      if (holRes.status === 200 && Array.isArray(holRes.data?.holidays)) {
        holidays = holRes.data.holidays;
      }
    } catch { /* fallback to direct */ }

    try {
      const cohRes = await serverAxiosInstance.get("/cohorts/", {
        headers: authHeaders,
        validateStatus: () => true,
      });
      if (cohRes.status === 200) {
        cohorts = Array.isArray(cohRes.data?.results) ? cohRes.data.results : Array.isArray(cohRes.data) ? cohRes.data : [];
      }
    } catch { /* fallback */ }

    const holidayEvents: AcademicCalendarEvent[] = holidays.map((h, idx) => {
      const ethStr = h.ethiopian ? `${h.ethiopian.month_name || `Month ${h.ethiopian.month}`} ${h.ethiopian.day}, ${h.ethiopian.year}` : "2019 E.C.";
      const gregStr = typeof h.gregorian === "string" ? h.gregorian : h.gregorian ? `${h.gregorian.year}-${String(h.gregorian.month).padStart(2, "0")}-${String(h.gregorian.day).padStart(2, "0")}` : "2026-09-27";

      return {
        id: `hol-${h.key || idx}`,
        title: h.name,
        titleAmharic: h.name,
        eventType: "Holiday",
        startDate: gregStr,
        ethiopianStartDate: ethStr,
        semester: (h.ethiopian?.month || 1) <= 6 ? "Semester I" : "Semester II",
        academicYear: "2019 E.C. (2026/2027)",
        description: h.description || "Canonical Christian liturgical feast observed across the Ethiopian Orthodox Church.",
        scope: "All",
        priority: "High",
        status: "Scheduled",
        isPublicHoliday: true,
        createdAt: "2026-08-15",
      };
    });

    const cohortEvents: AcademicCalendarEvent[] = cohorts.map((c) => ({
      id: `coh-${c.id}`,
      title: `${c.name} — Cohort Term`,
      titleAmharic: c.nameAmharic || c.name,
      eventType: "Academic",
      startDate: c.startsAt ? c.startsAt.split("T")[0] : "2026-10-01",
      endDate: c.endsAt ? c.endsAt.split("T")[0] : undefined,
      ethiopianStartDate: "መስከረም 21, 2019",
      semester: "Semester I",
      academicYear: "2019 E.C. (2026/2027)",
      description: "Scheduled course delivery cohort with synchronized lectures and evaluations.",
      scope: "Seminary",
      priority: "Normal",
      status: "Scheduled",
      isPublicHoliday: false,
      createdAt: "2026-08-15",
    }));

    const allEvents = [...cohortEvents, ...holidayEvents, ...customEvents];

    const stats: AcademicCalendarStats = {
      currentYear: "2019 E.C. (2026/2027)",
      activeSemester: "Semester I",
      upcomingEventsCount: allEvents.filter((e) => e.status === "Scheduled").length,
      holidaysCount: allEvents.filter((e) => e.isPublicHoliday).length,
      examPeriodsCount: allEvents.filter((e) => e.eventType === "Exam").length,
    };

    return NextResponse.json({ events: allEvents, stats }, { status: 200 });
  } catch (error: unknown) {
    console.error("Calendar API error:", error);
    return NextResponse.json({ error: "Failed to load calendar events" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.title || !body.startDate) {
      return NextResponse.json({ error: "Title and start date are required" }, { status: 400 });
    }

    const newEvent: AcademicCalendarEvent = {
      id: `cal-${Date.now().toString(36)}`,
      title: body.title,
      titleAmharic: body.titleAmharic || body.title,
      eventType: body.eventType || "Academic",
      startDate: body.startDate,
      endDate: body.endDate || undefined,
      ethiopianStartDate: body.ethiopianStartDate || "መስከረም 1, 2019",
      ethiopianEndDate: body.ethiopianEndDate || undefined,
      semester: body.semester || "Semester I",
      academicYear: body.academicYear || "2019 E.C. (2026/2027)",
      description: body.description || "",
      scope: body.scope || "All",
      priority: body.priority || "Normal",
      status: body.status || "Scheduled",
      isPublicHoliday: Boolean(body.isPublicHoliday),
      createdAt: new Date().toISOString().split("T")[0],
    };

    customEvents.push(newEvent);
    return NextResponse.json(newEvent, { status: 201 });
  } catch (error: unknown) {
    console.error("Create Calendar Event error:", error);
    return NextResponse.json({ error: "Failed to create calendar event" }, { status: 500 });
  }
}
