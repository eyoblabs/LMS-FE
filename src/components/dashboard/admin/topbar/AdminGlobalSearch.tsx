"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Fuse from "fuse.js";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useCourseStore } from "@/stores/useCourseStore";
import { useTeacherStudentsStore } from "@/stores/teacher";
import { useDebounce } from "@/hooks/useDebounce";
import {
  AdminSearchRecord,
  ADMIN_FUSE_OPTIONS,
  buildAdminSearchRecords,
} from "./adminSearch";
import { AdminSearchInputBar } from "./AdminSearchInputBar";
import { AdminSearchResultDropdown } from "./AdminSearchResultDropdown";

interface AdminGlobalSearchProps {
  className?: string;
  placeholder?: string;
  autoFocus?: boolean;
  onNavigate?: () => void;
}

export function AdminGlobalSearch({
  className = "",
  placeholder = "Search platform, users, courses...",
  autoFocus = false,
  onNavigate,
}: AdminGlobalSearchProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const { setSection } = useAdminUIStore();
  const { courses, fetchCourses } = useCourseStore();
  const { students, fetchStudents } = useTeacherStudentsStore();

  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const debouncedQuery = useDebounce(query, 200);

  useEffect(() => {
    if (courses.length === 0) fetchCourses().catch(() => undefined);
    if (students.length === 0) fetchStudents().catch(() => undefined);
  }, [courses.length, students.length, fetchCourses, fetchStudents]);

  const records = useMemo(
    () => buildAdminSearchRecords(courses, students),
    [courses, students]
  );

  const fuse = useMemo(() => new Fuse(records, ADMIN_FUSE_OPTIONS), [records]);

  const searchResults = useMemo(() => {
    const trimmed = debouncedQuery.trim();
    if (!trimmed) return [];
    return fuse.search(trimmed).slice(0, 8);
  }, [fuse, debouncedQuery]);

  const safeActiveIndex = Math.min(activeIndex, Math.max(searchResults.length - 1, 0));

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleSelect = (record: AdminSearchRecord) => {
    setSection(record.section, record.subItem);
    setIsOpen(false);
    setQuery("");
    onNavigate?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      return;
    }
    if (!searchResults.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIsOpen(true);
      setActiveIndex((prev) => (prev + 1) % searchResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + searchResults.length) % searchResults.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = searchResults[safeActiveIndex];
      if (target) handleSelect(target.item);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <AdminSearchInputBar
        query={query}
        placeholder={placeholder}
        autoFocus={autoFocus}
        showDropdown={isOpen && query.trim().length > 0}
        safeActiveIndex={safeActiveIndex}
        onQueryChange={(val) => {
          setQuery(val);
          setIsOpen(true);
          setActiveIndex(0);
        }}
        onFocus={() => {
          if (query.trim()) setIsOpen(true);
        }}
        onKeyDown={handleKeyDown}
        onClear={() => {
          setQuery("");
          setIsOpen(false);
          setActiveIndex(0);
        }}
      />

      {isOpen && query.trim().length > 0 && (
        <AdminSearchResultDropdown
          results={searchResults}
          safeActiveIndex={safeActiveIndex}
          trimmedQuery={query.trim()}
          itemRefs={itemRefs}
          onSelect={handleSelect}
          onSetActiveIndex={setActiveIndex}
        />
      )}
    </div>
  );
}
