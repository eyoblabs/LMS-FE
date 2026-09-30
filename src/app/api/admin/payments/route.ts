import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { PaymentRecord, PaymentStats } from "@/types/admin/payments";

interface BackendPayment {
  id: string;
  student?: { id: string; email: string; first_name?: string; last_name?: string } | string;
  student_name?: string;
  student_email?: string;
  course?: { id: string; title: string } | string;
  course_title?: string;
  purpose?: string;
  provider?: string;
  provider_reference?: string;
  transaction_id?: string;
  amount: string | number;
  currency?: string;
  status: string;
  created_at?: string;
}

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
    const providerParam = searchParams.get("provider") || "ALL";

    const res = await serverAxiosInstance.get("/payments/payments/", {
      headers: { Authorization: `Bearer ${token}` },
      params: { page_size: 100 },
      validateStatus: () => true,
    });

    const rawList: BackendPayment[] = Array.isArray(res.data?.results)
      ? res.data.results
      : Array.isArray(res.data)
        ? res.data
        : [];

    const mapped: PaymentRecord[] = rawList.map((p) => {
      let studentName = p.student_name || "Enrolled Student";
      let studentEmail = p.student_email || "student@gubaye.et";
      if (typeof p.student === "object" && p.student) {
        studentEmail = p.student.email;
        studentName = [p.student.first_name, p.student.last_name].filter(Boolean).join(" ") || p.student.email;
      }

      let courseTitle = p.course_title || "Orthodox Theological Studies";
      if (typeof p.course === "object" && p.course) {
        courseTitle = p.course.title;
      }

      const st = (p.status || "COMPLETED").toUpperCase() as PaymentRecord["status"];
      return {
        id: p.id,
        student: studentName,
        studentEmail,
        course: courseTitle,
        purpose: (p.purpose as PaymentRecord["purpose"]) || "course",
        provider: (p.provider as PaymentRecord["provider"]) || "chapa",
        providerReference: p.provider_reference || p.transaction_id || `REF-${p.id.slice(0, 8).toUpperCase()}`,
        amount: Number(p.amount) || 0,
        currency: p.currency || "ETB",
        status: st,
        createdAt: p.created_at || new Date().toISOString(),
      };
    });

    let filtered = mapped;
    if (statusParam !== "ALL") {
      filtered = filtered.filter((p) => p.status === statusParam);
    }
    if (providerParam !== "ALL") {
      filtered = filtered.filter((p) => p.provider === providerParam);
    }
    if (search) {
      filtered = filtered.filter(
        (p) =>
          p.student.toLowerCase().includes(search) ||
          p.studentEmail.toLowerCase().includes(search) ||
          p.course.toLowerCase().includes(search) ||
          p.providerReference.toLowerCase().includes(search)
      );
    }

    const totalVolume = mapped.reduce((acc, p) => acc + (p.status === "COMPLETED" ? p.amount : 0), 0);
    const successfulCount = mapped.filter((p) => p.status === "COMPLETED").length;
    const failedCount = mapped.filter((p) => p.status === "FAILED").length;
    const pendingCount = mapped.filter((p) => p.status === "PENDING").length;

    const stats: PaymentStats = {
      totalRevenue: totalVolume,
      monthlyVolume: totalVolume,
      successfulTransactions: successfulCount,
      pendingCount,
      failedCount,
      activeGateways: 3,
    };

    return NextResponse.json({
      success: true,
      data: {
        items: filtered,
        total: filtered.length,
        stats,
      },
    });
  } catch (error) {
    console.error("Admin Payments GET error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch payments", error: String(error) },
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
    const res = await serverAxiosInstance.post("/payments/payments/", body, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status < 200 || res.status >= 300) {
      return NextResponse.json(
        { error: res.data?.detail || "Failed to create payment" },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true, data: res.data }, { status: 201 });
  } catch (error) {
    console.error("Admin Payments POST error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create payment", error: String(error) },
      { status: 400 }
    );
  }
}
