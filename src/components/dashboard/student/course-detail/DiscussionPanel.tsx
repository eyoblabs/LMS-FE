"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  MessageSquare,
  Pin,
  Lock,
  ChevronRight,
  Send,
} from "lucide-react";
import type {
  BackendForumThread,
  BackendForumPost,
} from "@/types/student/courseDetail";
import { useCourseTabDataStore } from "@/stores/student/useStudentCourseViewStore";
import { formatStudentDate, formatStudentNumber, useI18n } from "@/i18n";
import axiosInstance from "@/lib/axios";

interface DiscussionPanelProps {
  courseId: string;
}

export function DiscussionPanel({ courseId }: DiscussionPanelProps) {
  const { t, language } = useI18n();
  const { threads, threadCount, isLoadingThreads, fetchThreads } =
    useCourseTabDataStore();
  const [showNewThread, setShowNewThread] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchThreads(courseId);
  }, [courseId, fetchThreads]);

  const handleCreateThread = useCallback(async () => {
    if (!newTitle.trim() || !newBody.trim()) return;
    setIsPosting(true);
    setError("");
    try {
      await axiosInstance.post(
        `/api/student/courses/${courseId}/forums/threads`,
        { title: newTitle.trim(), body: newBody.trim() },
      );
      setNewTitle("");
      setNewBody("");
      setShowNewThread(false);
      fetchThreads(courseId);
    } catch {
      setError(t("studentDiscussion.errorCreateThread"));
    } finally {
      setIsPosting(false);
    }
  }, [courseId, newTitle, newBody, fetchThreads, t]);

  if (isLoadingThreads) {
    return (
      <div className="space-y-3" aria-busy="true">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-16 rounded-xl bg-[#F0EDE2] dark:bg-[#283121] animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-[10px] text-[#7A8172] dark:text-[#8D9685]">
          {t(
            threadCount === 1
              ? "studentDiscussion.threadCountSingular"
              : "studentDiscussion.threadCountPlural",
            { n: formatStudentNumber(threadCount, language) },
          )}
        </p>
        <button
          type="button"
          onClick={() => setShowNewThread((s) => !s)}
          className="px-4 py-2 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold transition-colors shadow-xs"
        >
          {showNewThread ? t("studentCommon.cancel") : t("studentDiscussion.newThread")}
        </button>
      </div>

      {showNewThread && (
        <div className="p-5 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-3">
          <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
            {t("studentDiscussion.startDiscussion")}
          </h3>
          <input
            type="text"
            placeholder={t("studentDiscussion.threadTitlePlaceholder")}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] text-xs text-[#1B2117] dark:text-[#ECF0E7] placeholder:text-[#9DA495] focus:outline-none focus:ring-1 focus:ring-[#416834]"
          />
          <textarea
            placeholder={t("studentDiscussion.postPlaceholder")}
            rows={4}
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] text-xs text-[#1B2117] dark:text-[#ECF0E7] placeholder:text-[#9DA495] focus:outline-none focus:ring-1 focus:ring-[#416834] resize-none"
          />
          {error && (
            <p className="text-[10px] text-[#C4523B] dark:text-[#E87A65]">{error}</p>
          )}
          <div className="flex justify-end">
            <button
              type="button"
              disabled={isPosting || !newTitle.trim() || !newBody.trim()}
              onClick={handleCreateThread}
              className="px-4 py-2 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] text-xs font-semibold transition-colors shadow-xs disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              {isPosting ? t("studentCommon.posting") : t("studentCommon.post")}
            </button>
          </div>
        </div>
      )}

      {!threads || threads.length === 0 ? (
        <div className="p-10 text-center space-y-2">
          <MessageSquare className="w-8 h-8 text-[#9EA695] mx-auto" />
          <h3 className="text-sm font-semibold text-[#1B2117] dark:text-[#EAEFE6]">
            {t("studentDiscussion.emptyTitle")}
          </h3>
          <p className="text-xs text-[#7A8172] dark:text-[#8D9685]">
            {t("studentDiscussion.emptyBody")}
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl overflow-hidden shadow-2xs">
          <div className="divide-y divide-[#E8E6DC] dark:divide-[#2D3528]">
            {threads.map((thread) => (
              <ThreadItem key={thread.id} thread={thread} courseId={courseId} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ThreadItem({
  thread,
  courseId,
}: {
  thread: BackendForumThread;
  courseId: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const { t, language } = useI18n();

  return (
    <div>
      <button
        type="button"
        onClick={() => setExpanded((s) => !s)}
        className="w-full group flex items-center justify-between p-4 sm:px-5 hover:bg-[#F9FBF6] dark:hover:bg-[#1F271B] transition-colors text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 shrink-0 rounded-full bg-[#EEF2E8] dark:bg-[#232B1E] flex items-center justify-center text-[10px] font-bold text-[#30402C] dark:text-[#A4C294]">
            {thread.author?.fullName?.charAt(0) ?? "U"}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              {thread.isPinned && (
                <Pin className="w-3 h-3 text-[#B5A642] dark:text-[#D9C85C] shrink-0" />
              )}
              {thread.isLocked && (
                <Lock className="w-3 h-3 text-[#8A8370] dark:text-[#7E7A6A] shrink-0" />
              )}
              <h4 className="text-xs sm:text-sm font-medium text-[#1E231B] dark:text-[#ECEFE6] truncate">
                {thread.title}
              </h4>
            </div>
            <p className="text-[10px] text-[#7A8272] dark:text-[#8D9685] mt-0.5">
              {thread.author?.fullName ?? t("studentCommon.userFallback")} &middot;{" "}
              {/* TODO(i18n): "post" / "posts" — no postCount key in studentDiscussion */}
              {formatStudentNumber(thread.postCount, language)}{" "}
              {thread.postCount === 1 ? "post" : "posts"}
            </p>
          </div>
        </div>

        <ChevronRight
          className={`w-4 h-4 text-[#9EA695] shrink-0 transition-transform ${
            expanded ? "rotate-90" : ""
          }`}
        />
      </button>

      {expanded && <ThreadPosts threadId={thread.id} courseId={courseId} />}
    </div>
  );
}

function ThreadPosts({
  threadId,
  courseId,
}: {
  threadId: string;
  courseId: string;
}) {
  const [posts, setPosts] = useState<BackendForumPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [reply, setReply] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { t, language } = useI18n();

  useEffect(() => {
    let cancelled = false;
    axiosInstance
      .get(
        `/api/student/courses/${courseId}/forums/threads/${threadId}/posts?page_size=50`,
      )
      .then((res) => {
        if (cancelled) return;
        const data = res.data?.results ?? (Array.isArray(res.data) ? res.data : []);
        setPosts(data);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [courseId, threadId]);

  const handleReply = useCallback(async () => {
    if (!reply.trim()) return;
    setIsPosting(true);
    try {
      const res = await axiosInstance.post(
        `/api/student/courses/${courseId}/forums/threads/${threadId}/posts`,
        { body: reply.trim() },
      );
      setPosts((prev) => [...prev, res.data]);
      setReply("");
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch {
      // silent
    } finally {
      setIsPosting(false);
    }
  }, [courseId, threadId, reply]);

  return (
    <div className="border-t border-[#E8E6DC] dark:border-[#2D3528] bg-[#FAFAF5] dark:bg-[#171E14] px-5 py-4 space-y-3">
      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="h-12 rounded-lg bg-[#F0EDE2] dark:bg-[#283121] animate-pulse"
            />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <p className="text-[10px] text-center text-[#7A8172] dark:text-[#8D9685] py-3">
          {t("studentDiscussion.noPostsYet")}
        </p>
      ) : (
        <div className="space-y-3 max-h-72 overflow-y-auto">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex gap-2.5"
            >
              <div className="w-6 h-6 shrink-0 rounded-full bg-[#EEF2E8] dark:bg-[#232B1E] flex items-center justify-center text-[9px] font-bold text-[#30402C] dark:text-[#A4C294]">
                {post.author?.fullName?.charAt(0) ?? "U"}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-[#1B2117] dark:text-[#ECF0E7]">
                  {post.author?.fullName ?? t("studentCommon.userFallback")}
                  <span className="font-normal text-[#7A8172] dark:text-[#8D9685] ml-1.5">
                    {formatStudentDate(post.createdAt, language)}
                  </span>
                </p>
                <p className="text-xs text-[#6E7566] dark:text-[#A3AA9A] leading-relaxed mt-0.5 whitespace-pre-wrap">
                  {post.body}
                </p>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      )}

      <div className="flex items-center gap-2 pt-1">
        <input
          type="text"
          placeholder={t("studentDiscussion.replyPlaceholder")}
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleReply();
            }
          }}
          className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-[#1C2218] border border-[#EFECE0] dark:border-[#2B3423] text-xs text-[#1B2117] dark:text-[#ECF0E7] placeholder:text-[#9DA495] focus:outline-none focus:ring-1 focus:ring-[#416834]"
        />
        <button
          type="button"
          disabled={isPosting || !reply.trim()}
          onClick={handleReply}
          className="p-2 rounded-xl bg-[#283922] text-white hover:bg-[#344A2C] transition-colors shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
