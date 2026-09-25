import { NextRequest, NextResponse } from "next/server";
import { admissionsDb, computeAdmissionsStats } from "./admissionsData";
import { AdmissionApplication } from "@/types/admin/admissions";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase().trim() || "";
    const status = searchParams.get("status") || "ALL";
    const programId = searchParams.get("programId") || "ALL";

    let filtered = [...admissionsDb];

    if (status !== "ALL") {
      filtered = filtered.filter((app) => app.status === status);
    }
    if (programId !== "ALL") {
      filtered = filtered.filter((app) => app.programId === programId);
    }
    if (search) {
      filtered = filtered.filter(
        (app) =>
          app.studentName.toLowerCase().includes(search) ||
          app.studentEmail.toLowerCase().includes(search) ||
          app.programName.toLowerCase().includes(search)
      );
    }

    const stats = computeAdmissionsStats();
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
      { success: false, message: "Failed to fetch admissions applications", error: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const newApp: AdmissionApplication = {
      id: `app-${Date.now()}`,
      studentId: body.studentId || `usr-${Date.now()}`,
      studentName: body.studentName,
      studentEmail: body.studentEmail,
      studentPhone: body.studentPhone || "",
      programId: body.programId,
      programName: body.programName,
      programAmharic: body.programAmharic || "",
      status: "PENDING",
      notes: body.notes || "",
      documents: body.documents || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    admissionsDb.unshift(newApp);

    return NextResponse.json(
      { success: true, message: "Application submitted successfully", data: newApp },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to create application", error: String(error) },
      { status: 400 }
    );
  }
}
