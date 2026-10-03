"use client";

import React, { useEffect, useState, useCallback } from "react";
import { X, Send, MessageSquare, User } from "lucide-react";
import axiosInstance from "@/lib/axios";

interface ForumPost {
  id: string;
  body: string;
  authorName?: string;
  createdAt?: string;
  isStaffReply?: boolean;
}

interface ThreadDetailModalProps {
  courseId: string;
  threadId: string;
  threadTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ThreadDetailModal({
  courseId,
  threadId,
  threadTitle,
  isOpen,
  onClose,
}: ThreadDetailModalProps) {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [replyBody, setReplyBody] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchPosts = useCallback(async () => {
    try {
      const res = await axiosInstance.get<{ results?: ForumPost[] } | ForumPost[]>(
        `/api/student/courses/${courseId}/forums/threads/${threadId}/posts`
      );
      const items = Array.isArray(res.data) ? res.data : res.data?.results || [];
      setPosts(items);
    } catch {
      setPosts([]);
    } finally {
      setIsLoading(false);
    }
  }, [courseId, threadId]);

  useEffect(() => {
    if (!isOpen || !courseId || !threadId) return;
    let cancelled = false;
    axiosInstance
      .get<{ results?: ForumPost[] } | ForumPost[]>(
        `/api/student/courses/${courseId}/forums/threads/${threadId}/posts`
      )
      .then((res) => {
        if (!cancelled) {
          const items = Array.isArray(res.data) ? res.data : res.data?.results || [];
          setPosts(items);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPosts([]);
          setIsLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, courseId, threadId]);

  if (!isOpen) return null;

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyBody.trim()) return;
    setIsSubmitting(true);
    try {
      await axiosInstance.post(
        `/api/student/courses/${courseId}/forums/threads/${threadId}/posts`,
        { body: replyBody.trim() }
      );
      setReplyBody("");
      fetchPosts();
    } catch (e) {
      console.error("Failed to post reply:", e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-white dark:bg-[#1A2217] border border-[#E8E6DC] dark:border-[#2A3624] shadow-xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#E8E6DC] dark:border-[#2A3624] flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0 pr-4">
            <MessageSquare className="w-4 h-4 text-[#D9A441] shrink-0" />
            <h3 className="text-sm sm:text-base font-bold text-[#1A2016] dark:text-[#ECF0E7] truncate">{threadTitle}</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-[#707669] hover:bg-[#F5F4EE] dark:hover:bg-[#2A3624] shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="h-20 rounded-xl bg-white/60 dark:bg-[#151C12]/60 shimmer p-4" />
              ))}
            </div>
          ) : posts.length === 0 ? (
            <p className="text-xs text-center text-[#707669] py-8">No replies yet. Be the first to join the conversation!</p>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="p-4 rounded-xl bg-[#FAFBF5] dark:bg-[#151C12] border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#30402C]/10 text-[#30402C] dark:text-[#A3B88C] flex items-center justify-center text-[10px] font-bold">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7]">
                      {post.authorName || "Student"}
                    </span>
                    {post.isStaffReply && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#D9A441]/20 text-[#D9A441]">Teacher</span>
                    )}
                  </div>
                  {post.createdAt && (
                    <span className="text-[10px] text-[#A4AB9D]">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#292907] dark:text-[#ECE9DD] leading-relaxed whitespace-pre-wrap pl-8">
                  {post.body}
                </p>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSendReply} className="p-3 sm:p-4 border-t border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#1A2217] flex gap-2">
          <input
            type="text"
            required
            value={replyBody}
            onChange={(e) => setReplyBody(e.target.value)}
            placeholder="Write a thoughtful reply..."
            className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-[#FAFBF5] dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7] focus:outline-hidden focus:ring-2 focus:ring-[#30402C]"
          />
          <button
            type="submit"
            disabled={isSubmitting || !replyBody.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#30402C] text-white hover:bg-[#3D5238] disabled:opacity-50 shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            Reply
          </button>
        </form>
      </div>
    </div>
  );
}
