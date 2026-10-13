import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { AuditTrailItem, AuditTrailResponse } from "@/types/gemgami/analytics";
import { RawQueueItem } from "@/types/gemgami/queue";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action");
  const search = (searchParams.get("search") || "").toLowerCase().trim();

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json<AuditTrailResponse>({ results: [], total: 0 });
    }

    // Query real moderation queue to extract all audited content actions
    const res = await serverAxiosInstance.get("/moderation/queue/", {
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      const rawList: RawQueueItem[] = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.results)
        ? res.data.results
        : [];

      // Filter to reviewed actions
      const reviewed = rawList.filter(
        (item) => item.status === "approved" || item.status === "rejected" || Boolean(item.digital_signature)
      );

      let items: AuditTrailItem[] = reviewed.map((item) => ({
        id: item.id,
        contentId: item.object_id || item.id,
        contentTitle: item.title || "Theological Submission",
        contentType: item.content_type_name || item.category || "Course",
        action: item.status === "approved" ? "approved" : "rejected",
        reviewerName: item.reviewer_name || "Theological Reviewer",
        reviewerRole: "Committee Reviewer",
        reviewerAvatar: item.author_avatar || null,
        timestamp: item.reviewed_at || item.updated_at || item.created_at || new Date().toISOString(),
        digitalSignature: item.digital_signature || "Pending Digital Hash",
        notes: item.review_notes || null,
      }));

      if (action && action !== "all") {
        items = items.filter((item) => item.action === action);
      }

      if (search) {
        items = items.filter(
          (item) =>
            item.contentTitle.toLowerCase().includes(search) ||
            item.reviewerName.toLowerCase().includes(search) ||
            item.digitalSignature.toLowerCase().includes(search)
        );
      }

      return NextResponse.json<AuditTrailResponse>({
        results: items,
        total: items.length,
      });
    }

    return NextResponse.json<AuditTrailResponse>({ results: [], total: 0 });
  } catch (error: unknown) {
    console.error("Gemgami audit route error:", error);
    return NextResponse.json<AuditTrailResponse>({ results: [], total: 0 });
  }
}
