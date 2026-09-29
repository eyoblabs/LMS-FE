"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Plus, Search, Pin } from "lucide-react";
import { useTeacherForumsStore, useTeacherCoursesStore } from "@/stores/teacher";
import { useAuthStore } from "@/stores/authStore";
import { ForumThreadSummary } from "@/types/teacher";
import { ThreadCardItem } from "./forums/ThreadCardItem";
import { ThreadDetailModal } from "./forums/ThreadDetailModal";
import { NewThreadModal } from "./forums/NewThreadModal";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useI18n } from "@/i18n";
import { TeacherListSkeleton } from "./TeacherDashboardSkeleton";

export function TeacherForumsView() {
  const { t } = useI18n();
  const [courseId, setCourseId] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [openThreadId, setOpenThreadId] = useState<string | null>(null);
  const [threadToDelete, setThreadToDelete] = useState<ForumThreadSummary | null>(null);

  const { courses, fetchCourses } = useTeacherCoursesStore();
  const {
    threads,
    activeThread,
    posts,
    postsCount,
    isLoadingThreads,
    isLoadingThread,
    isSubmitting,
    fetchThreads,
    createThread,
    fetchThreadDetail,
    deleteThread,
    togglePin,
    lockThread,
    createReply,
    deleteReply,
    clearActiveThread,
  } = useTeacherForumsStore();
  const currentUserId = useAuthStore((s) => s.user?.id);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  // Default to the first course once the list arrives (render-time
  // derivation instead of a setState-in-effect).
  if (!courseId && courses.length > 0) {
    setCourseId(courses[0].id);
  }

  useEffect(() => {
    if (courseId) fetchThreads(courseId);
  }, [courseId, fetchThreads]);

  useEffect(() => {
    if (courseId && openThreadId) fetchThreadDetail(courseId, openThreadId);
  }, [courseId, openThreadId, fetchThreadDetail]);

  const visibleThreads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return threads;
    return threads.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.author?.fullName || t.author?.email || "").toLowerCase().includes(q)
    );
  }, [threads, searchQuery]);

  const handleDeleteThread = async () => {
    if (!threadToDelete) return;
    const target = threadToDelete;
    setThreadToDelete(null);
    await deleteThread(courseId, target.id);
  };

  const handleDeleteReply = async (postId: string) => {
    if (!openThreadId) return;
    await deleteReply(courseId, openThreadId, postId);
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight dark:text-[#ece9dd]">
            {t("forums.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1.5 dark:text-[#8b8e82]">
            {t("forums.subtitle")}
          </p>
        </div>
        <button
          type="button"
          disabled={!courseId}
          onClick={() => setCreateOpen(true)}
          data-tour="forums-new-thread"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-xl hover:bg-[#42563A] transition-colors cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="w-4 h-4" />
           {t("forums.newDiscussion")}
        </button>
      </section>

      {/* COURSE SELECTOR + SEARCH */}
      <section className="flex flex-col sm:flex-row gap-3">
        <select
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          aria-label={t("forums.selectCourseForum")}
          className="w-full sm:w-72 px-3 py-2.5 border border-[#E8E6DC] rounded-xl font-manrope text-sm text-[#292907] bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744] dark:border-[#333a2e] dark:bg-[#1e2318] dark:text-[#ece9dd]"
        >
          {courses.length === 0 && <option value="">{t("forums.noCourses")}</option>}
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>

        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A397]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("forums.searchPlaceholder")}
            className="w-full pl-9 pr-3 py-2.5 border border-[#E8E6DC] rounded-xl font-manrope text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744] dark:border-[#333a2e] dark:bg-[#1e2318] dark:text-[#ece9dd]"
          />
        </div>
      </section>

      {/* THREAD LIST */}
      {isLoadingThreads ? (
        <TeacherListSkeleton count={4} columns={2} />
      ) : visibleThreads.length === 0 ? (
        <div className="col-span-full py-14 text-center bg-white border border-dashed border-[#D8D8CC] rounded-xl dark:bg-[#182015] dark:border-[#333a2e]">
          <Pin className="w-6 h-6 mx-auto text-[#C9CBBD] mb-2" />
          <p className="font-bricolage text-base font-semibold text-[#38452E] dark:text-[#c9ccbb]">{t("forums.emptyTitle")}</p>
          <p className="text-xs text-[#77796E] mt-1 dark:text-[#8b8e82]">
            {searchQuery
              ? t("forums.emptyFilter")
              : t("forums.emptyDefault")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleThreads.map((thread) => (
            <ThreadCardItem
              key={thread.id}
              thread={thread}
              onOpen={(t) => setOpenThreadId(t.id)}
              onTogglePin={(t) => togglePin(courseId, t)}
              onDelete={setThreadToDelete}
            />
          ))}
        </div>
      )}

      {/* MODALS */}
      {createOpen && (
        <NewThreadModal
          isSubmitting={isSubmitting}
          onClose={() => setCreateOpen(false)}
          onSubmit={async (title, body) => {
            const created = await createThread(courseId, { title, body });
            return !!created;
          }}
        />
      )}

      {openThreadId && (
        <ThreadDetailModal
          thread={threads.find((t) => t.id === openThreadId) || activeThread!}
          posts={posts}
          postsCount={postsCount}
          isLoading={isLoadingThread}
          isSubmitting={isSubmitting}
          currentUserId={currentUserId}
          onClose={() => {
            setOpenThreadId(null);
            clearActiveThread();
            if (courseId) fetchThreads(courseId);
          }}
          onTogglePin={(t) => togglePin(courseId, t)}
          onLock={lockThread}
          onReply={async (body) => createReply(courseId, openThreadId, body)}
          onDeleteReply={handleDeleteReply}
        />
      )}

      <ConfirmDialog
        open={!!threadToDelete}
        title={t("forums.deleteThreadTitle")}
        highlightText={threadToDelete?.title}
        message={t("forums.deleteThreadMessage")}
        confirmLabel={t("forums.deleteThreadConfirm")}
        onConfirm={handleDeleteThread}
        onCancel={() => setThreadToDelete(null)}
      />
    </div>
  );
}
