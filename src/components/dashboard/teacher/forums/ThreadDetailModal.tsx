"use client";

import React, { useState } from "react";
import { Loader2, Lock, Pin, Trash2, X } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { ForumPostItem, ForumThreadSummary } from "@/types/teacher";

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

export function ThreadDetailModal({
  thread,
  posts,
  postsCount,
  isLoading,
  isSubmitting,
  currentUserId,
  onClose,
  onTogglePin,
  onLock,
  onReply,
  onDeleteReply,
}: ThreadDetailModalProps) {
  const [replyBody, setReplyBody] = useState("");
  const [postToDelete, setPostToDelete] = useState<string | null>(null);

  const canReply = !thread.isLocked;

  const handleSubmitReply = async () => {
    const trimmed = replyBody.trim();
    if (trimmed.length < 2) return;
    const ok = await onReply(trimmed);
    if (ok) setReplyBody("");
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 p-5 border-b border-[#E8E6DC]">
          <div className="min-w-0">
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block mb-1">
              Course Discussion
            </span>
            <h2 className="text-base font-bold font-bricolage text-[#292907] leading-snug break-words">
              {thread.title}
            </h2>
            <div className="flex items-center gap-2 mt-1.5">
              {thread.isPinned && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#856519] bg-[#F5ECCB] px-1.5 py-0.5 rounded">
                  <Pin className="w-3 h-3" /> Pinned
                </span>
              )}
              {thread.isLocked && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
                  <Lock className="w-3 h-3" /> Locked
                </span>
              )}
              <span className="font-manrope text-[11px] text-[#A1A397]">
                {postsCount} {postsCount === 1 ? "post" : "posts"}
              </span>
            </div>
          </div>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Moderation actions */}
        <div className="flex gap-2 px-5 py-2.5 border-b border-[#EFEEE7] bg-[#FAF9F3]">
          <button
            type="button"
            onClick={() => onTogglePin(thread)}
            className="font-manrope text-xs font-bold text-[#38452E] hover:bg-white px-2.5 py-1.5 rounded-lg border border-[#D8D8CC] transition-colors cursor-pointer"
          >
            {thread.isPinned ? "Unpin" : "Pin to top"}
          </button>
          {!thread.isLocked && (
            <button
              type="button"
              onClick={() => onLock(thread.courseId, thread.id)}
              className="font-manrope text-xs font-bold text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg border border-red-200 transition-colors cursor-pointer"
            >
              Lock thread
            </button>
          )}
        </div>

        {/* Posts timeline */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {isLoading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="w-5 h-5 animate-spin text-[#30402C]" />
            </div>
          ) : posts.length === 0 ? (
            <p className="text-xs text-[#77796E] text-center py-10 bg-[#FAF9F3] rounded-lg">
              No replies yet.
            </p>
          ) : (
            posts.map((post) => {
              const authorName = post.author?.fullName || post.author?.email || "User";
              const isOwn = !!currentUserId && post.author?.id === currentUserId;
              return (
                <div key={post.id} className="bg-[#FAF9F3] border border-[#EFEDE4] rounded-xl p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <b className="font-manrope text-xs text-[#292907]">{authorName}</b>
                      {isOwn && (
                        <span className="ml-1.5 text-[10px] font-bold text-[#40572D] bg-[#EFF2E5] px-1.5 py-0.5 rounded align-middle">
                          You
                        </span>
                      )}
                      <span className="block font-manrope text-[10px] text-[#A1A397] mt-0.5">
                        {post.createdAt
                          ? new Date(post.createdAt).toLocaleString([], {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })
                          : ""}
                        {post.isEdited ? " · edited" : ""}
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label="Delete reply"
                      title="Remove reply"
                      disabled={isSubmitting}
                      onClick={() => setPostToDelete(post.id)}
                      className="p-1 rounded text-[#A1A397] hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="mt-2 font-manrope text-xs leading-relaxed text-[#38452E] whitespace-pre-wrap break-words">
                    {post.body}
                  </p>
                </div>
              );
            })
          )}
        </div>

        {/* Reply composer */}
        <div className="p-4 border-t border-[#E8E6DC]">
          {canReply ? (
            <div className="flex items-end gap-2">
              <textarea
                value={replyBody}
                onChange={(e) => setReplyBody(e.target.value)}
                placeholder="Write a reply… (min 2 characters)"
                rows={2}
                maxLength={5000}
                className="flex-1 resize-none px-3 py-2 border border-[#E8E6DC] rounded-xl font-manrope text-xs focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
              />
              <button
                type="button"
                disabled={isSubmitting || replyBody.trim().length < 2}
                onClick={handleSubmitReply}
                className="px-4 h-9 bg-[#30402C] text-white font-manrope text-xs font-bold rounded-xl hover:bg-[#42563A] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center gap-1.5"
              >
                {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Reply
              </button>
            </div>
          ) : (
            <p className="text-center font-manrope text-xs text-[#77796E] py-1.5 bg-[#FAF9F3] rounded-lg">
              This thread is locked — replying is disabled.
            </p>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={!!postToDelete}
        title="Remove this reply?"
        message="The student's reply will be permanently removed from the discussion."
        confirmLabel="Remove reply"
        isPending={isSubmitting}
        onConfirm={() => {
          if (postToDelete) onDeleteReply(postToDelete);
          setPostToDelete(null);
        }}
        onCancel={() => setPostToDelete(null)}
      />
    </ModalPortal>
  );
}
