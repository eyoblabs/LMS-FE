import { NextRequest, NextResponse } from "next/server";
import { initialEnrollments } from "../admissionsAuxData";
import { EnrollmentRecord } from "@/types/admin/admissions";

const enrollmentsDb: EnrollmentRecord[] = [...initialEnrollments];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase().trim() || "";
    const status = searchParams.get("status") || "ALL";

    let filtered = enrollmentsDb;
    if (status !== "ALL") {
      filtered = filtered.filter((r) => r.status === status);
    }
    if (search) {
      filtered = filtered.filter(
        (r) =>
          r.studentName.toLowerCase().includes(search) ||
          r.studentEmail.toLowerCase().includes(search) ||
          r.programName.toLowerCase().includes(search) ||
          r.cohortName.toLowerCase().includes(search)
      );
    }

    return NextResponse.json({ success: true, data: filtered });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch enrollments", error: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const newRecord: EnrollmentRecord = {
      id: `enr-${Date.now()}`,
      studentId: body.studentId || `usr-${Date.now()}`,
      studentName: body.studentName,
      studentEmail: body.studentEmail,
      programName: body.programName,
      cohortName: body.cohortName || "2026-Fall Classical Cohort",
      enrolledAt: new Date().toISOString(),
      status: "ENROLLED",
      tuitionStatus: body.tuitionStatus || "Paid",
    };
    enrollmentsDb.unshift(newRecord);
    return NextResponse.json({ success: true, data: newRecord }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to create enrollment record", error: String(error) },
      { status: 400 }
    );
  }
}
