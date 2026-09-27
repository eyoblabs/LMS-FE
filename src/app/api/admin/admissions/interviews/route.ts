import { NextRequest, NextResponse } from "next/server";
import { initialInterviews } from "../admissionsAuxData";
import { AdmissionInterview } from "@/types/admin/admissions";

const interviewsDb: AdmissionInterview[] = [...initialInterviews];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase().trim() || "";
    const status = searchParams.get("status") || "ALL";

    let filtered = interviewsDb;
    if (status !== "ALL") {
      filtered = filtered.filter((i) => i.status === status);
    }
    if (search) {
      filtered = filtered.filter(
        (i) =>
          i.candidateName.toLowerCase().includes(search) ||
          i.candidateEmail.toLowerCase().includes(search) ||
          i.programName.toLowerCase().includes(search) ||
          i.interviewerName.toLowerCase().includes(search)
      );
    }

    return NextResponse.json({ success: true, data: filtered });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch interviews", error: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const newInterview: AdmissionInterview = {
      id: `int-${Date.now()}`,
      applicationId: body.applicationId || "app-manual",
      candidateName: body.candidateName,
      candidateEmail: body.candidateEmail,
      programName: body.programName,
      scheduledAt: body.scheduledAt,
      interviewerName: body.interviewerName,
      interviewerTitle: body.interviewerTitle || "Faculty Examiner",
      status: "SCHEDULED",
    };
    interviewsDb.unshift(newInterview);
    return NextResponse.json({ success: true, data: newInterview }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to schedule interview", error: String(error) },
      { status: 400 }
    );
  }
}
