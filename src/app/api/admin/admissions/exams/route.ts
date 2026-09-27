import { NextRequest, NextResponse } from "next/server";
import { initialExams } from "../admissionsAuxData";
import { EntranceExam } from "@/types/admin/admissions";

const examsDb: EntranceExam[] = [...initialExams];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase().trim() || "";
    const status = searchParams.get("status") || "ALL";

    let filtered = examsDb;
    if (status !== "ALL") {
      filtered = filtered.filter((e) => e.status === status);
    }
    if (search) {
      filtered = filtered.filter(
        (e) =>
          e.candidateName.toLowerCase().includes(search) ||
          e.candidateEmail.toLowerCase().includes(search) ||
          e.examType.toLowerCase().includes(search)
      );
    }

    return NextResponse.json({ success: true, data: filtered });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch entrance exams", error: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const newExam: EntranceExam = {
      id: `exam-${Date.now()}`,
      applicationId: body.applicationId || "app-manual",
      candidateName: body.candidateName,
      candidateEmail: body.candidateEmail,
      examType: body.examType,
      scheduledDate: body.scheduledDate,
      passingScore: body.passingScore || 70,
      status: "SCHEDULED",
      examinerName: body.examinerName,
    };
    examsDb.unshift(newExam);
    return NextResponse.json({ success: true, data: newExam }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to schedule exam", error: String(error) },
      { status: 400 }
    );
  }
}
