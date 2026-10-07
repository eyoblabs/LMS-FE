import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    if (!id) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    const { searchParams } = new URL(req.url);
    const page = searchParams.get("page") || "1";
    const pageSize = searchParams.get("page_size") || "10";

    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;
    const headers: Record<string, string> = {};
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await serverAxiosInstance.get(`/courses/${id}/reviews/list/`, {
      params: { page, page_size: pageSize },
      headers,
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json(res.data, { status: 200 });
    }

    return NextResponse.json({
      data: [],
      meta: { total: 0, averageRating: 0, ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } },
      pagination: { page: Number(page), limit: Number(pageSize), totalPages: 1 },
    });
  } catch (error: unknown) {
    console.error("Course reviews GET proxy error:", error);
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
    if (!id) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    const body = await req.json();
    const res = await serverAxiosInstance.post(`/courses/${id}/reviews/`, body, {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300) {
      return NextResponse.json(res.data, { status: res.status });
    }

    return NextResponse.json(
      { error: res.data?.detail || res.data?.error || "Failed to submit review" },
      { status: res.status }
    );
  } catch (error: unknown) {
    console.error("Course reviews POST proxy error:", error);
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 });
  }
}
