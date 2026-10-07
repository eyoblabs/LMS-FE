"use client";

import { useEffect, useMemo } from "react";
import Fuse, { FuseResult } from "fuse.js";
import { useDebounce } from "@/hooks/useDebounce";
import { useStudentDashboardStore } from "@/stores/student/useStudentDashboardStore";
import { useStudentCoursesStore } from "@/stores/student/useStudentCoursesStore";
import { useStudentAssignmentsStore } from "@/stores/student/useStudentAssignmentsStore";
import { useStudentAssessmentsStore } from "@/stores/student/useStudentAssessmentsStore";
import { useStudentLiveClassesStore } from "@/stores/student/useStudentLiveClassesStore";
import {
  buildStudentSearchRecords,
  STUDENT_FUSE_OPTIONS,
  MAX_RESULTS_PER_GROUP,
  SEARCH_KIND_ORDER,
  SearchKind,
  SearchRecord,
} from "@/lib/search/studentSearch";
import { StudentGroupRow, StudentItemRow } from "./StudentSearchResultDropdown";

export function useStudentGlobalSearch(query: string, activeIndex: number) {
  const { data: dashboardData, isLoading: dashboardLoading, fetchDashboardData } =
    useStudentDashboardStore();
  const { courses, isLoading: coursesLoading, fetchEnrolledCourses } =
    useStudentCoursesStore();
  const { assignments, fetchAssignments } = useStudentAssignmentsStore();
  const { cards: assessments, fetchAssessments } = useStudentAssessmentsStore();
  const { classes: liveClasses, isLoading: liveClassesLoading, fetchLiveClasses } =
    useStudentLiveClassesStore();

  const isDataLoading = dashboardLoading || coursesLoading || liveClassesLoading;
  const debouncedQuery = useDebounce(query, 200);

  useEffect(() => {
    fetchDashboardData();
    fetchEnrolledCourses();
    fetchAssignments();
    fetchAssessments();
    fetchLiveClasses();
  }, [fetchDashboardData, fetchEnrolledCourses, fetchAssignments, fetchAssessments, fetchLiveClasses]);

  const records = useMemo<SearchRecord[]>(
    () => buildStudentSearchRecords({ dashboardData, courses, assignments, assessments, liveClasses }),
    [dashboardData, courses, assignments, assessments, liveClasses]
  );

  const fuse = useMemo(() => new Fuse(records, STUDENT_FUSE_OPTIONS), [records]);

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

  const rows = useMemo<(StudentGroupRow | StudentItemRow)[]>(() => {
    const r: (StudentGroupRow | StudentItemRow)[] = [];
    let runningIndex = 0;
    for (const g of grouped) {
      r.push({ type: "header", kind: g.kind });
      for (const item of g.items) {
        r.push({ type: "item", kind: g.kind, result: item, index: runningIndex });
        runningIndex += 1;
      }
    }
    return r;
  }, [grouped]);

  const safeActiveIndex = Math.min(activeIndex, Math.max(flatResults.length - 1, 0));

  return {
    rows,
    flatResults,
    isDataLoading,
    safeActiveIndex,
  };
}
