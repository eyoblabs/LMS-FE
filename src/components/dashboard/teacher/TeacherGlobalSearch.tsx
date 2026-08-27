"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Fuse, { FuseResult } from "fuse.js";
import { TeacherView } from "@/data/data";
import { useDebounce } from "@/hooks/useDebounce";
import { useI18n } from "@/i18n";
import {
  useTeacherAssignmentsStore,
  useTeacherCoursesStore,
  useTeacherLiveClassesStore,
  useTeacherQuizzesStore,
  useTeacherStudentsStore,
} from "@/stores/teacher";
import {
  buildSearchRecords,
  FUSE_OPTIONS,
  hydrateTeacherSearch,
  MAX_RESULTS_PER_GROUP,
  SEARCH_KIND_ORDER,
  type SearchKind,
  type SearchRecord,
} from "@/lib/search/teacherSearch";
import { SearchInputBar } from "./search/SearchInputBar";
import {
  SearchResultDropdown,
  GroupRow,
  ItemRow,
} from "./search/SearchResultDropdown";

const KIND_TO_VIEW: Record<SearchKind, TeacherView> = {
  course: "courses",
  student: "students",
  assignment: "assignments",
  quiz: "quizzes",
  "live-class": "live-classes",
};

interface TeacherGlobalSearchProps {
  onSelectView: (view: TeacherView) => void;
  onNavigate?: () => void;
  className?: string;
  placeholder?: string;
  autoFocus?: boolean;
}

export function TeacherGlobalSearch({
  onSelectView,
  onNavigate,
  className = "",
  placeholder,
  autoFocus = false,
}: TeacherGlobalSearchProps) {
  const { t } = useI18n();
  const resolvedPlaceholder = placeholder ?? t("topbar.searchPlaceholder");
  const { courses, isLoading: coursesLoading, fetchCourses } = useTeacherCoursesStore();
  const { students, isLoading: studentsLoading, fetchStudents } = useTeacherStudentsStore();
  const { liveClasses, isLoading: liveClassesLoading, fetchLiveClasses } =
    useTeacherLiveClassesStore();
  const { assignments, isLoading: assignmentsLoading, fetchAssignments } =
    useTeacherAssignmentsStore();
  const { quizzes, isLoading: quizzesLoading, fetchQuizzes } = useTeacherQuizzesStore();

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const debouncedQuery = useDebounce(query, 250);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const isDataLoading =
    coursesLoading || studentsLoading || liveClassesLoading || assignmentsLoading || quizzesLoading;

  useEffect(() => {
    hydrateTeacherSearch([fetchCourses, fetchStudents, fetchLiveClasses, fetchAssignments, fetchQuizzes]);
  }, [fetchCourses, fetchStudents, fetchLiveClasses, fetchAssignments, fetchQuizzes]);

  const records = useMemo<SearchRecord[]>(
    () => buildSearchRecords({ courses, students, liveClasses, assignments, quizzes }),
    [courses, students, liveClasses, assignments, quizzes]
  );

  const fuse = useMemo(() => new Fuse(records, FUSE_OPTIONS), [records]);

  const grouped = useMemo(() => {
    const trimmed = debouncedQuery.trim();
    if (!trimmed) return [];
    const raw = fuse.search(trimmed);
    const groups: { kind: SearchKind; items: FuseResult<SearchRecord>[] }[] = [];
    for (const kind of SEARCH_KIND_ORDER) {
      const items = raw.filter((r) => r.item.kind === kind).slice(0, MAX_RESULTS_PER_GROUP);
      if (items.length > 0) groups.push({ kind, items });
    }
    return groups;
  }, [fuse, debouncedQuery]);

  const flatResults = useMemo(
    () => grouped.flatMap((g) => g.items.map((result) => ({ kind: g.kind, result }))),
    [grouped]
  );

  const rows = useMemo<(GroupRow | ItemRow)[]>(() => {
    const output: (GroupRow | ItemRow)[] = [];
    let index = 0;
    for (const group of grouped) {
      output.push({ type: "header", kind: group.kind });
      for (const result of group.items) {
        output.push({ type: "item", kind: group.kind, result, index });
        index += 1;
      }
    }
    return output;
  }, [grouped]);

  const trimmedQuery = query.trim();
  const showDropdown = open && trimmedQuery.length > 0;
  const safeActiveIndex = Math.min(activeIndex, Math.max(flatResults.length - 1, 0));

  useEffect(() => {
    const el = itemRefs.current[safeActiveIndex];
    el?.scrollIntoView({ block: "nearest" });
  }, [safeActiveIndex, flatResults]);

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, []);

  const selectResult = (kind: SearchKind) => {
    setQuery("");
    setOpen(false);
    setActiveIndex(0);
    onSelectView(KIND_TO_VIEW[kind]);
    onNavigate?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      (e.target as HTMLInputElement).blur();
      return;
    }
    if (flatResults.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => (i + 1) % flatResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + flatResults.length) % flatResults.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = flatResults[safeActiveIndex] ?? flatResults[0];
      if (target) selectResult(target.kind);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <SearchInputBar
        query={query}
        placeholder={resolvedPlaceholder}
        autoFocus={autoFocus}
        showDropdown={showDropdown}
        safeActiveIndex={safeActiveIndex}
        onQueryChange={(val) => {
          setQuery(val);
          setOpen(true);
          setActiveIndex(0);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        onClear={() => {
          setQuery("");
          setOpen(false);
          setActiveIndex(0);
          const input = containerRef.current?.querySelector("input");
          if (input instanceof HTMLInputElement) input.focus();
        }}
      />

      {showDropdown && (
        <SearchResultDropdown
          rows={rows}
          safeActiveIndex={safeActiveIndex}
          trimmedQuery={trimmedQuery}
          isDataLoading={isDataLoading}
          flatResultsLength={flatResults.length}
          itemRefs={itemRefs}
          onSelectResult={selectResult}
          onSetActiveIndex={setActiveIndex}
        />
      )}
    </div>
  );
}
