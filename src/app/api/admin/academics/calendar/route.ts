import { NextRequest, NextResponse } from "next/server";
import { AcademicCalendarEvent, AcademicCalendarStats } from "@/types/admin/calendar";

export const dynamic = "force-dynamic";

const customEvents: AcademicCalendarEvent[] = [];

const BASE_EVENTS: AcademicCalendarEvent[] = [
  {
    id: "cal-01",
    title: "Meskerem Term Admission & Registration Deadline",
    titleAmharic: "የመስከረም መንፈቀ ዓመት ምዝገባ ማጠናቀቂያ",
    eventType: "Admission",
    startDate: "2026-09-11",
    endDate: "2026-09-26",
    ethiopianStartDate: "መስከረም 1, 2019",
    ethiopianEndDate: "መስከረም 16, 2019",
    semester: "Semester I",
    academicYear: "2019 E.C. (2026/2027)",
    description: "Final registration, entrance interview verification, and clerical candidate screening.",
    scope: "All",
    priority: "High",
    status: "Completed",
    isPublicHoliday: false,
    createdAt: "2026-08-15",
  },
  {
    id: "cal-02",
    title: "Feast of the Holy Cross (Meskel) Recess",
    titleAmharic: "የደመራ እና የመስቀል በዓል ዕረፍት",
    eventType: "Holiday",
    startDate: "2026-09-27",
    endDate: "2026-09-29",
    ethiopianStartDate: "መስከረም 17, 2019",
    ethiopianEndDate: "መስከረም 19, 2019",
    semester: "Semester I",
    academicYear: "2019 E.C. (2026/2027)",
    description: "Feast of the Discovery of the True Cross. Academic offices and live classes are suspended.",
    scope: "All",
    priority: "Normal",
    status: "Scheduled",
    isPublicHoliday: true,
    createdAt: "2026-08-15",
  },
  {
    id: "cal-03",
    title: "Semester I Formal Lectures Commence",
    titleAmharic: "የመጀመሪያ መንፈቀ ዓመት መደበኛ ትምህርት መጀመሪያ",
    eventType: "Academic",
    startDate: "2026-10-01",
    ethiopianStartDate: "መስከረም 21, 2019",
    semester: "Semester I",
    academicYear: "2019 E.C. (2026/2027)",
    description: "All live cohort classes, traditional Gubaye sessions, and asynchronous modules begin.",
    scope: "All",
    priority: "High",
    status: "Scheduled",
    isPublicHoliday: false,
    createdAt: "2026-08-15",
  },
  {
    id: "cal-04",
    title: "Midterm Assessment & Zema Viva Voice Evaluations",
    titleAmharic: "የመንፈቀ ዓመት መካከለኛ የዜማ እና የጽሑፍ ፈተና",
    eventType: "Exam",
    startDate: "2026-11-20",
    endDate: "2026-11-27",
    ethiopianStartDate: "ኅዳር 11, 2019",
    ethiopianEndDate: "ኅዳር 18, 2019",
    semester: "Semester I",
    academicYear: "2019 E.C. (2026/2027)",
    description: "Comprehensive mid-semester testing across theological doctrine and oral chanting mastery.",
    scope: "Seminary",
    priority: "High",
    status: "Scheduled",
    isPublicHoliday: false,
    createdAt: "2026-08-15",
  },
  {
    id: "cal-05",
    title: "Nativity (Genna) & Theophany (Timkat) Liturgical Recess",
    titleAmharic: "የልደት (ገና) እና የጥምቀት በዓላት ዕረፍት",
    eventType: "Holiday",
    startDate: "2027-01-06",
    endDate: "2027-01-21",
    ethiopianStartDate: "ታኅሣሥ 28, 2019",
    ethiopianEndDate: "ጥር 13, 2019",
    semester: "Semester I",
    academicYear: "2019 E.C. (2026/2027)",
    description: "Church festival period across Ethiopian dioceses. Seminary dormitories remain open.",
    scope: "All",
    priority: "Normal",
    status: "Scheduled",
    isPublicHoliday: true,
    createdAt: "2026-08-15",
  },
  {
    id: "cal-06",
    title: "Semester I Final Examinations & Digua Defense",
    titleAmharic: "የመጀመሪያ መንፈቀ ዓመት ማጠቃለያ ፈተና",
    eventType: "Exam",
    startDate: "2027-02-05",
    endDate: "2027-02-18",
    ethiopianStartDate: "ጥር 28, 2019",
    ethiopianEndDate: "የካቲት 11, 2019",
    semester: "Semester I",
    academicYear: "2019 E.C. (2026/2027)",
    description: "Final written examinations, online quizzes, and senior oral thesis defenses.",
    scope: "All",
    priority: "High",
    status: "Scheduled",
    isPublicHoliday: false,
    createdAt: "2026-08-15",
  },
  {
    id: "cal-07",
    title: "Holy Week (Himamat) & Resurrection (Fasika) Fast Observance",
    titleAmharic: "የሰሙነ ሕማማት ጾም እና የትንሣኤ በዓል",
    eventType: "Holiday",
    startDate: "2027-04-26",
    endDate: "2027-05-04",
    ethiopianStartDate: "ሚያዝያ 18, 2019",
    ethiopianEndDate: "ሚያዝያ 26, 2019",
    semester: "Semester II",
    academicYear: "2019 E.C. (2026/2027)",
    description: "Solemn liturgical prayer, prostrations, and Paschal celebrations.",
    scope: "All",
    priority: "High",
    status: "Scheduled",
    isPublicHoliday: true,
    createdAt: "2026-08-15",
  },
];

export async function GET() {
  const allEvents = [...BASE_EVENTS, ...customEvents];
  const stats: AcademicCalendarStats = {
    currentYear: "2019 E.C. (2026/2027)",
    activeSemester: "Semester I",
    upcomingEventsCount: allEvents.filter((e) => e.status === "Scheduled").length,
    holidaysCount: allEvents.filter((e) => e.isPublicHoliday).length,
    examPeriodsCount: allEvents.filter((e) => e.eventType === "Exam").length,
  };
  return NextResponse.json({ events: allEvents, stats }, { status: 200 });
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
