import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const res = await serverAxiosInstance.get(`/programs/${id}/reviews/list/`, {
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json(res.data, { status: 200 });
    }

    return NextResponse.json({
      data: [],
      meta: {
        total: 0,
        averageRating: 0,
        ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      },
      pagination: { page: 1, limit: 10, totalPages: 1 },
    });
  } catch {
    return NextResponse.json({
      data: [],
      meta: { total: 0, averageRating: 0, ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } },
      pagination: { page: 1, limit: 10, totalPages: 1 },
    });
  }
}

export async function POST(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    if (!token) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post(`/programs/${id}/reviews/`, body, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json(res.data, { status: res.status });
    }

    return NextResponse.json({
      id: `prog-rev-${Date.now()}`,
      programId: id,
      rating: body.rating,
      body: body.body || "",
      studentId: "me",
      studentName: "Student",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to submit program review" }, { status: 500 });
  }
}
