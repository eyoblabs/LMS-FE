"use client";

import React, { useEffect, useRef, useState } from "react";
import { Lock, Pin, SendHorizontal, Trash2 } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { ForumPostItem, ForumThreadSummary } from "@/types/teacher";
import { useI18n } from "@/i18n";

interface ThreadDetailModalProps {
  thread: ForumThreadSummary;
  posts: ForumPostItem[];
  postsCount: number;
  isLoading: boolean;
  isSubmitting: boolean;
  currentUserId?: string;
  onClose: () => void;
  onTogglePin: (thread: ForumThreadSummary) => void;
  onLock: (courseId: string, threadId: string) => void;
  onReply: (body: string) => Promise<boolean>;
  onDeleteReply: (postId: string) => void;
}

const getInitials = (name: string): string =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "?";

const formatTimestamp = (value?: string): string => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
};

/**
 * LinkedIn-style conversation panel — slides in from the right edge
 * instead of a centered modal.
 */
export function ThreadDetailModal({
  thread,
  posts,
  isLoading,
  isSubmitting,
  currentUserId,
  onClose,
  onTogglePin,
  onLock,
  onReply,
  onDeleteReply,
}: ThreadDetailModalProps) {
  const { t } = useI18n();
  const [replyBody, setReplyBody] = useState("");
  const [postToDelete, setPostToDelete] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Keep the newest message in view — LinkedIn behavior.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [posts.length, isLoading]);

  // Grow the composer as the user types, up to ~5 rows.
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [replyBody]);

  const canReply = !thread.isLocked;

  const handleSubmitReply = async () => {
    const trimmed = replyBody.trim();
    if (trimmed.length < 2 || isSubmitting) return;
    const ok = await onReply(trimmed);
    if (ok) {
      setReplyBody("");
      requestAnimationFrame(() => textareaRef.current?.focus());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmitReply();
    }
  };

  const renderBubble = (post: ForumPostItem) => {
    const isOwn = !!currentUserId && post.author?.id === currentUserId;
    const authorName = post.author?.fullName || post.author?.email || t("forums.fallbackPoster");

    return (
      <div key={post.id} className={`group flex items-end gap-2 ${isOwn ? "justify-end" : "justify-start"}`}>
        {!isOwn && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFF2E5] font-manrope text-[10px] font-bold text-[#40572D]">
            {getInitials(authorName)}
          </span>
        )}
        <div className="max-w-[78%]">
          {!isOwn && (
            <span className="mb-0.5 block px-1 font-manrope text-[11px] font-bold text-[#66705B]">
              {authorName}
            </span>
          )}
          <div className="relative">
            <div
              className={`px-3.5 py-2.5 rounded-2xl font-manrope text-xs leading-relaxed whitespace-pre-wrap break-words ${
                isOwn
                  ? "bg-[#30402C] text-white rounded-br-md"
                  : "bg-[#F1F0EA] text-[#292907] rounded-bl-md"
              }`}
            >
              {post.body}
            </div>
            <button
              type="button"
              aria-label={t("forums.deleteReply")}
              title={t("forums.removeReply")}
              disabled={isSubmitting}
              onClick={() => setPostToDelete(post.id)}
              className={`absolute -top-2 p-1 rounded-full bg-white border border-[#E8E6DC] text-[#A1A397] hover:text-red-600 hover:border-red-200 shadow-xs transition-opacity opacity-0 group-hover:opacity-100 disabled:opacity-50 cursor-pointer ${
                isOwn ? "-left-7" : "-right-7"
              }`}
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
          <span
            className={`mt-1 block px-1 font-manrope text-[10px] text-[#A1A397] ${
              isOwn ? "text-right" : ""
            }`}
          >
            {formatTimestamp(post.createdAt)}
            {post.isEdited ? t("forums.edited") : ""}
          </span>
        </div>
        {isOwn && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D6DCBF] font-manrope text-[10px] font-bold text-[#38452E]">
            {getInitials(authorName)}
          </span>
        )}
      </div>
    );
  };

  return (
    <Sheet open onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full gap-0 bg-white p-0 sm:max-w-lg"
      >
        {/* HEADER */}
        <header className="flex items-center gap-3 px-4 py-3 border-b border-[#E8E6DC] shrink-0 pr-14">
          <div className="min-w-0 flex-1">
            <h2 className="font-bricolage text-sm font-bold text-[#292907] truncate">
              {thread.title}
            </h2>
            <span className="font-manrope text-[11px] text-[#A1A397]">
              {isLoading
                ? t("forums.loading")
                : t("forums.messageCount", { count: posts.length, s: posts.length === 1 ? "" : "s" })}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={thread.isPinned ? t("forums.unpinThread") : t("forums.pinThread")}
              title={thread.isPinned ? t("forums.unpin") : t("forums.pinToTop")}
              onClick={() => onTogglePin(thread)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                thread.isPinned
                  ? "text-[#B8860B] bg-[#FBF4E4]"
                  : "text-[#A1A397] hover:text-[#292907] hover:bg-gray-100"
              }`}
            >
              <Pin className="w-4 h-4" />
            </button>
            {!thread.isLocked && (
              <button
                type="button"
                aria-label={t("forums.lockThread")}
                title={t("forums.lockThread")}
                onClick={() => onLock(thread.courseId, thread.id)}
                className="p-2 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
              </button>
            )}
          </div>
        </header>

        {/* MESSAGES */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#FAFAF6]">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent" />
            </div>
          ) : posts.length === 0 ? (
            <div className="py-14 text-center">
              <p className="font-bricolage text-sm font-semibold text-[#38452E]">{t("forums.noMessages")}</p>
              <p className="font-manrope text-xs text-[#77796E] mt-1">
                {t("forums.noMessagesHint")}
              </p>
            </div>
          ) : (
            <>
              {thread.isLocked && (
                <div className="flex justify-center pb-1">
                  <span className="inline-flex items-center gap-1.5 font-manrope text-[10px] font-bold text-red-600 bg-red-50 border border-red-100 px-2.5 py-1 rounded-full">
                    <Lock className="w-3 h-3" /> {t("forums.threadLocked")}
                  </span>
                </div>
              )}
              {posts.map(renderBubble)}
            </>
          )}
        </div>

        {/* COMPOSER — docked at the bottom */}
        <footer className="shrink-0 border-t border-[#E8E6DC] bg-white p-3">
          {canReply ? (
            <div className="flex items-end gap-2">
              <textarea
                ref={textareaRef}
                value={replyBody}
                onChange={(e) => setReplyBody(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t("forums.replyPlaceholder")}
                rows={1}
                maxLength={5000}
                disabled={isSubmitting}
                className="flex-1 resize-none px-3.5 py-2.5 max-h-[120px] border border-[#E8E6DC] rounded-2xl font-manrope text-xs focus:outline-none focus:ring-2 focus:ring-[#5F8744] disabled:opacity-60"
              />
              <button
                type="button"
                aria-label={t("forums.sendMessage")}
                disabled={isSubmitting || replyBody.trim().length < 2}
                onClick={handleSubmitReply}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#30402C] text-white hover:bg-[#42563A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <SendHorizontal className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <p className="text-center font-manrope text-xs text-[#77796E] py-2 bg-[#FAF9F3] rounded-xl">
              {t("forums.replyDisabled")}
            </p>
          )}
        </footer>
      </SheetContent>

      <ConfirmDialog
        open={!!postToDelete}
        title={t("forums.deleteReplyTitle")}
        message={t("forums.deleteReplyMessage")}
        confirmLabel={t("forums.deleteReplyConfirm")}
        isPending={isSubmitting}
        onConfirm={() => {
          if (postToDelete) onDeleteReply(postToDelete);
          setPostToDelete(null);
        }}
        onCancel={() => setPostToDelete(null)}
      />
    </Sheet>
  );
}
