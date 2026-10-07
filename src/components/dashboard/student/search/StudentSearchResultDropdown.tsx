"use client";

import React from "react";
import { FuseResult } from "fuse.js";
import { SearchKind, SearchRecord, SEARCH_KIND_LABELS } from "@/lib/search/studentSearch";
import { StudentSearchResultItem } from "./StudentSearchResultItem";

export interface StudentGroupRow {
  type: "header";
  kind: SearchKind;
}

export interface StudentItemRow {
  type: "item";
  kind: SearchKind;
  result: FuseResult<SearchRecord>;
  index: number;
}

interface StudentSearchResultDropdownProps {
  rows: (StudentGroupRow | StudentItemRow)[];
  safeActiveIndex: number;
  trimmedQuery: string;
  isDataLoading: boolean;
  flatResultsLength: number;
  itemRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  onSelectResult: (record: SearchRecord) => void;
  onSetActiveIndex: (index: number) => void;
}

export function StudentSearchResultDropdown({
  rows,
  safeActiveIndex,
  trimmedQuery,
  isDataLoading,
  flatResultsLength,
  itemRefs,
  onSelectResult,
  onSetActiveIndex,
}: StudentSearchResultDropdownProps) {
  return (
    <div
      id="student-global-search-results"
      className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white dark:bg-[#1E241B] border border-[#E8E6DC] dark:border-[#333A2E] rounded-2xl shadow-xl z-50 max-h-105 overflow-y-auto py-2 backdrop-blur-md"
      role="listbox"
      aria-label="Student search results"
    >
      {isDataLoading && flatResultsLength === 0 ? (
        <div className="p-3 space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2 animate-pulse">
              <div className="w-7 h-7 rounded-lg bg-gray-200 dark:bg-gray-800 shrink-0" />
              <div className="space-y-1.5 flex-1">
                <div className="h-3 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
                <div className="h-2 w-1/2 rounded bg-gray-100 dark:bg-gray-900" />
              </div>
            </div>
          ))}
        </div>
      ) : flatResultsLength === 0 ? (
        <div className="px-4 py-8 text-center">
          <p className="text-xs font-semibold text-[#292907] dark:text-[#E8ECE2]">
            No results for &ldquo;{trimmedQuery}&rdquo;
          </p>
          <p className="mt-1 text-[11px] text-[#7A8272] dark:text-[#9EA596]">
            Try searching for courses, assignments, live classes, or library topics
          </p>
        </div>
      ) : (
        <>
          {rows.map((row) => {
            if (row.type === "header") {
              return (
                <div
                  key={`header-${row.kind}`}
                  className="px-4 pt-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#8A9182] dark:text-[#9EA596]"
                >
                  {SEARCH_KIND_LABELS[row.kind]}
                </div>
              );
            }

            const { result, index } = row;
            return (
              <StudentSearchResultItem
                key={`${result.item.kind}-${result.item.id}`}
                item={result.item}
                matches={result.matches}
                isActive={index === safeActiveIndex}
                itemRef={(el) => {
                  itemRefs.current[index] = el;
                }}
                onMouseEnter={() => onSetActiveIndex(index)}
                onSelect={() => onSelectResult(result.item)}
              />
            );
          })}

          <div className="mt-2 border-t border-[#E8E6DC] dark:border-[#333A2E] px-4 py-2 flex items-center justify-between text-[10px] text-[#888F80] dark:text-[#9EA596]">
            <span>↑↓ to navigate</span>
            <span>↵ to open</span>
            <span>esc to close</span>
          </div>
        </>
      )}
    </div>
  );
}
