"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import { MessageSquare, Plus, Search, Pin, MessageCircle } from "lucide-react";
import axiosInstance from "@/lib/axios";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import BrandSplash from "@/components/ui/brand-splash";
import { NewDiscussionModal } from "@/components/dashboard/student/discussions/NewDiscussionModal";
import { ThreadDetailModal } from "@/components/dashboard/student/discussions/ThreadDetailModal";
import { useI18n } from "@/i18n";

interface CourseOption { id: string; title: string; }
interface ForumThread {
  id: string;
  title: string;
  authorName?: string;
  replyCount?: number;
  postCount?: number;
  isPinned?: boolean;
  createdAt?: string;
}

export default function StudentDiscussionsPage() {
  const { ready, allowed } = useRoleGuard(["student", "committee", "admission"]);
  const { language } = useI18n();
  const [courses, setCourses] = useState<CourseOption[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const [threads, setThreads] = useState<ForumThread[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeThread, setActiveThread] = useState<ForumThread | null>(null);

  useEffect(() => {
    if (!ready || !allowed) return;
    axiosInstance.get<{ results?: CourseOption[] } | CourseOption[]>("/api/student/courses")
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : res.data?.results || [];
        setCourses(list);
        if (list.length > 0) setSelectedCourseId(list[0].id);
        else setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, [ready, allowed]);

  const reloadThreads = useCallback((courseId: string) => {
    if (!courseId) return;
    axiosInstance.get<{ results?: ForumThread[] } | ForumThread[]>(
      `/api/student/courses/${courseId}/forums/threads`
    ).then((res) => {
      setThreads(Array.isArray(res.data) ? res.data : res.data?.results || []);
    }).catch(() => {
      setThreads([]);
    });
  }, []);

  useEffect(() => {
    if (!selectedCourseId) return;
    let cancelled = false;
    axiosInstance.get<{ results?: ForumThread[] } | ForumThread[]>(
      `/api/student/courses/${selectedCourseId}/forums/threads`
    ).then((res) => {
      if (!cancelled) {
        setThreads(Array.isArray(res.data) ? res.data : res.data?.results || []);
        setIsLoading(false);
      }
    }).catch(() => {
      if (!cancelled) {
        setThreads([]);
        setIsLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [selectedCourseId]);

  const filtered = useMemo(() => {
    if (!search.trim()) return threads;
    return threads.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));
  }, [threads, search]);

  if (!ready || !allowed) return <BrandSplash className="min-h-[80vh]" />;

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bricolage font-bold text-[#1A2016] dark:text-[#ECF0E7]">
            {language === "am" ? "ውይይቶች" : "Discussions"}
          </h1>
          <p className="text-xs sm:text-sm text-[#707669] dark:text-[#A4AB9D] mt-1">
            {language === "am" ? "ከመምህራን እና ከተማሪዎች ጋር መንፈሳዊ ግንዛቤዎችን ይለዋወጡ።" : "Exchange theological insights with teachers and peers."}
          </p>
        </div>
        {selectedCourseId && (
          <button onClick={() => setIsModalOpen(true)} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#30402C] text-white hover:bg-[#3D5238] transition shadow-2xs">
            <Plus className="w-4 h-4 text-[#D9A441]" /> {language === "am" ? "አዲስ ውይይት" : "New Discussion"}
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <select value={selectedCourseId} onChange={(e) => setSelectedCourseId(e.target.value)} className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-[#1E261B] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7]">
          {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#707669]" />
          <input type="text" placeholder="Search discussions..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl bg-white dark:bg-[#1E261B] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7]" />
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="h-20 rounded-2xl bg-white/60 dark:bg-[#182015]/60 border border-[#E8E6DC]/60 p-4 shimmer" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D5D8CC] dark:border-[#2A3624] p-12 text-center bg-white/40 dark:bg-[#182015]/40">
          <MessageCircle className="w-10 h-10 text-[#707669] mx-auto mb-3 opacity-40" />
          <h3 className="text-sm font-bold text-[#1A2016] dark:text-[#ECF0E7]">No discussions yet</h3>
          <p className="text-xs text-[#707669] dark:text-[#A4AB9D] mt-1">Start a conversation for this course!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((t) => (
            <div key={t.id} onClick={() => setActiveThread(t)} className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#182015] border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 hover:border-[#D9A441]/50 cursor-pointer transition shadow-2xs flex items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  {t.isPinned && <Pin className="w-3.5 h-3.5 text-[#D9A441] shrink-0 fill-current" />}
                  <h4 className="text-sm font-bold text-[#1A2016] dark:text-[#ECF0E7] truncate">{t.title}</h4>
                </div>
                <div className="text-[11px] text-[#707669] dark:text-[#A4AB9D]">{t.authorName || "Student"} {t.createdAt && `• ${new Date(t.createdAt).toLocaleDateString()}`}</div>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#30402C]/10 text-[#30402C] dark:text-[#A3B88C] text-xs font-semibold shrink-0">
                <MessageSquare className="w-3.5 h-3.5" /> <span>{t.replyCount ?? t.postCount ?? 0}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedCourseId && isModalOpen && (
        <NewDiscussionModal courseId={selectedCourseId} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onCreated={() => reloadThreads(selectedCourseId)} />
      )}
      {selectedCourseId && activeThread && (
        <ThreadDetailModal courseId={selectedCourseId} threadId={activeThread.id} threadTitle={activeThread.title} isOpen={!!activeThread} onClose={() => { setActiveThread(null); reloadThreads(selectedCourseId); }} />
      )}
    </div>
  );
}
