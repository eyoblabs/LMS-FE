"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import { SearchRecord } from "@/lib/search/studentSearch";
import { StudentSearchInputBar } from "./StudentSearchInputBar";
import { StudentSearchResultDropdown } from "./StudentSearchResultDropdown";
import { useStudentGlobalSearch } from "./useStudentGlobalSearch";

interface StudentGlobalSearchProps {
  className?: string;
  autoFocus?: boolean;
  onNavigate?: () => void;
}

export function StudentGlobalSearch({
  className = "",
  autoFocus = false,
  onNavigate,
}: StudentGlobalSearchProps) {
  const router = useRouter();
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const { rows, flatResults, isDataLoading, safeActiveIndex } = useStudentGlobalSearch(
    query,
    activeIndex
  );

  useEffect(() => {
    itemRefs.current[safeActiveIndex]?.scrollIntoView({ block: "nearest" });
  }, [safeActiveIndex]);

  const handleSelectResult = (record: SearchRecord) => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
    router.push(record.url);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (flatResults.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((prev) => (prev + 1) % flatResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatResults.length) % flatResults.length);
    } else if (e.key === "Enter" && flatResults[safeActiveIndex]) {
      e.preventDefault();
      handleSelectResult(flatResults[safeActiveIndex].result.item);
    }
  };

  useEffect(() => {
    const handleGlobalShortcuts = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", handleGlobalShortcuts);
    return () => window.removeEventListener("keydown", handleGlobalShortcuts);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const placeholder = t("studentHeader.searchPlaceholder") || "Search courses, lessons, library…";

  return (
    <div ref={containerRef} className={cn("relative w-[380px] max-w-full", className)}>
      <StudentSearchInputBar
        query={query}
        placeholder={placeholder}
        autoFocus={autoFocus}
        inputRef={inputRef}
        onFocus={() => Boolean(query.trim()) && setOpen(true)}
        onQueryChange={(val) => {
          setQuery(val);
          setOpen(Boolean(val.trim()));
          setActiveIndex(0);
        }}
        onKeyDown={handleKeyDown}
        onClear={() => {
          setQuery("");
          setOpen(false);
          setActiveIndex(0);
          inputRef.current?.focus();
        }}
      />

      {open && Boolean(query.trim()) && (
        <StudentSearchResultDropdown
          rows={rows}
          safeActiveIndex={safeActiveIndex}
          trimmedQuery={query.trim()}
          isDataLoading={isDataLoading}
          flatResultsLength={flatResults.length}
          itemRefs={itemRefs}
          onSelectResult={handleSelectResult}
          onSetActiveIndex={setActiveIndex}
        />
      )}
    </div>
  );
}
