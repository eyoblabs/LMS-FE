import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ENV } from "@/lib/env";
import serverAxiosInstance from "@/lib/server-axios";
import { DiscussionItem, DiscussionsResponse } from "@/types/gemgami/discussions";

export const dynamic = "force-dynamic";

interface RawDiscussionItem {
  id: string;
  title: string;
  body?: string;
  content_snippet?: string;
  contentSnippet?: string;
  category?: string;
  course_id?: string;
  is_pinned?: boolean;
  isPinned?: boolean;
  is_locked?: boolean;
  isLocked?: boolean;
  post_count?: number;
  replyCount?: number;
  author?: {
    id: string;
    email?: string;
    full_name?: string;
    name?: string;
    role?: string;
    avatar?: string | null;
    avatar_url?: string | null;
  };
  created_at?: string;
  createdAt?: string;
  last_activity_at?: string;
  lastActivityAt?: string;
}

function parseItem(raw: RawDiscussionItem): DiscussionItem {
  const isLocked = Boolean(raw.isLocked ?? raw.is_locked ?? false);
  const isPinned = Boolean(raw.isPinned ?? raw.is_pinned ?? false);
  const authorName =
    raw.author?.full_name || raw.author?.name || raw.author?.email || "Community User";

  return {
    id: raw.id,
    title: raw.title,
    contentSnippet: raw.contentSnippet || raw.content_snippet || raw.body || "Forum topic thread",
    category: raw.category || "General Discussion",
    status: isLocked ? "locked" : "active",
    isPinned,
    author: {
      id: raw.author?.id || "anonymous",
      name: authorName,
      role: raw.author?.role || "Member",
      avatar: raw.author?.avatar || raw.author?.avatar_url || null,
    },
    reportCount: isLocked ? 1 : 0,
    flags: [],
    replyCount: raw.replyCount ?? raw.post_count ?? 0,
    viewCount: 0,
    createdAt: raw.createdAt || raw.created_at || new Date().toISOString(),
    lastActivityAt: raw.lastActivityAt || raw.last_activity_at || raw.created_at || new Date().toISOString(),
  };
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const filter = searchParams.get("filter") || "all";
  const search = (searchParams.get("search") || "").toLowerCase().trim();

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ENV.jwtCookieName)?.value;

    if (!token) {
      return NextResponse.json<DiscussionsResponse>({
        results: [],
        total: 0,
        counts: { all: 0, reported: 0, locked: 0, underReview: 0, resolved: 0 },
      });
    }

    const res = await serverAxiosInstance.get("/moderation/discussions/", {
      params: { filter, search },
      headers: { Authorization: `Bearer ${token}` },
      validateStatus: () => true,
    });

    if (res.status >= 200 && res.status < 300 && res.data) {
      const rawList: RawDiscussionItem[] = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.results)
        ? res.data.results
        : [];

      let items = rawList.map(parseItem);

      if (filter === "locked") {
        items = items.filter((d) => d.status === "locked");
      }

      if (search) {
        items = items.filter(
          (d) =>
            d.title.toLowerCase().includes(search) ||
            d.author.name.toLowerCase().includes(search)
        );
      }

      const payload: DiscussionsResponse = {
        results: items,
        total: items.length,
        counts: {
          all: items.length,
          reported: items.filter((d) => d.reportCount > 0).length,
          locked: items.filter((d) => d.status === "locked").length,
          underReview: 0,
          resolved: 0,
        },
      };

      return NextResponse.json(payload);
    }

    return NextResponse.json<DiscussionsResponse>({
      results: [],
      total: 0,
      counts: { all: 0, reported: 0, locked: 0, underReview: 0, resolved: 0 },
    });
  } catch (error: unknown) {
    console.error("Gemgami discussions proxy error:", error);
    return NextResponse.json<DiscussionsResponse>({
      results: [],
      total: 0,
      counts: { all: 0, reported: 0, locked: 0, underReview: 0, resolved: 0 },
    });
  }
}
