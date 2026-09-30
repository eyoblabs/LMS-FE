import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { AdmissionApplication, AdmissionsStats } from "@/types/admin/admissions";

export async function GET(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase().trim() || "";
    const statusParam = searchParams.get("status") || "ALL";

    const res = await serverAxiosInstance.get("/admissions/admin/applications/", {
      headers: { Authorization: `Bearer ${token}` },
      params: { search, status: statusParam },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data?.items) {
      const stats: AdmissionsStats = res.data.stats || {
        totalApplications: res.data.items.length,
        pendingReview: res.data.items.filter((a: AdmissionApplication) => a.status === "PENDING").length,
        underReview: res.data.items.filter((a: AdmissionApplication) => a.status === "UNDER_REVIEW").length,
        approved: res.data.items.filter((a: AdmissionApplication) => a.status === "APPROVED").length,
        rejected: res.data.items.filter((a: AdmissionApplication) => a.status === "REJECTED").length,
      };

      return NextResponse.json({
        success: true,
        data: {
          items: res.data.items,
          total: res.data.total ?? res.data.items.length,
          stats,
        },
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        items: [],
        total: 0,
        stats: { totalApplications: 0, pendingReview: 0, underReview: 0, approved: 0, rejected: 0 },
      },
    });
  } catch (error) {
    console.error("Admin Admissions GET error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch admissions applications", error: String(error) },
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
    const res = await serverAxiosInstance.post("/admissions/apply/", body, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || "Failed to submit application" },
        { status: res.status }
      );
    }

    return NextResponse.json(
      { success: true, message: "Application submitted successfully", data: res.data },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin Admissions POST error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create application", error: String(error) },
      { status: 400 }
    );
  }
}
