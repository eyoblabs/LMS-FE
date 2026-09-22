"use client";

import React from "react";
import { FuseResult } from "fuse.js";
import {
  BookOpen,
  Users,
  ClipboardList,
  FileQuestion,
  Video,
  CornerDownLeft,
} from "lucide-react";
import { useI18n } from "@/i18n";
import {
  type SearchKind,
  type SearchRecord,
} from "@/lib/search/teacherSearch";
import { HighlightedText } from "./SearchHighlight";

export interface GroupRow {
  type: "header";
  kind: SearchKind;
}

export interface ItemRow {
  type: "item";
  kind: SearchKind;
  result: FuseResult<SearchRecord>;
  index: number;
}

const KIND_ICONS: Record<SearchKind, React.ReactNode> = {
  course: <BookOpen className="w-3.5 h-3.5" />,
  student: <Users className="w-3.5 h-3.5" />,
  assignment: <ClipboardList className="w-3.5 h-3.5" />,
  quiz: <FileQuestion className="w-3.5 h-3.5" />,
  "live-class": <Video className="w-3.5 h-3.5" />,
};

const KIND_LABELS = {
  course: "search.kindCourses",
  student: "search.kindStudents",
  assignment: "nav.assignments",
  quiz: "nav.quizzes",
  "live-class": "nav.liveClasses",
} as const;

interface SearchResultDropdownProps {
  rows: (GroupRow | ItemRow)[];
  safeActiveIndex: number;
  trimmedQuery: string;
  isDataLoading: boolean;
  flatResultsLength: number;
  itemRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  onSelectResult: (kind: SearchKind) => void;
  onSetActiveIndex: (index: number) => void;
}

export function SearchResultDropdown({
  rows,
  safeActiveIndex,
  trimmedQuery,
  isDataLoading,
  flatResultsLength,
  itemRefs,
  onSelectResult,
  onSetActiveIndex,
}: SearchResultDropdownProps) {
  const { t } = useI18n();
  return (
    <div
      id="teacher-global-search-results"
      className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white border border-[#E8E6DC] rounded-xl shadow-lg z-50 max-h-105 overflow-y-auto py-1"
      role="listbox"
      aria-label={t("search.searchResultsLabel")}
    >
      {isDataLoading && flatResultsLength === 0 ? (
        <div className="p-2 space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2">
              <div className="w-6 h-6 rounded-md shimmer shrink-0" />
              <div className="space-y-1.5 flex-1">
                <div className="h-3 w-3/4 rounded shimmer-medium" />
                <div className="h-2.5 w-1/2 rounded shimmer" />
              </div>
            </div>
          ))}
        </div>
      ) : flatResultsLength === 0 ? (
        <div className="px-4 py-6 text-center">
          <p className="text-xs font-medium text-[#737669]">{t("search.noResultsFor", { query: trimmedQuery })}</p>
          <p className="mt-1 text-[10px] text-gray-400">{t("search.tryDifferentKeyword")}</p>
        </div>
      ) : (
        rows.map((row) => {
          if (row.type === "header") {
            return (
              <div
                key={`header-${row.kind}`}
                className="px-4 pt-2.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#A1A397]"
              >
                {t(KIND_LABELS[row.kind])}
              </div>
            );
          }
          const { result, index } = row;
          const titleIndices = result.matches?.find((m) => m.key === "title")?.indices;
          return (
            <button
              key={`${result.item.kind}-${result.item.id}`}
              id={`teacher-search-result-${index}`}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              type="button"
              role="option"
              aria-selected={index === safeActiveIndex}
              onMouseEnter={() => onSetActiveIndex(index)}
              onClick={() => onSelectResult(row.kind)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer ${
                index === safeActiveIndex ? "bg-[#F5F4EE]" : "bg-transparent"
              }`}
            >
              <span className="shrink-0 w-7 h-7 rounded-lg bg-[#F0F1E7] flex items-center justify-center text-[#737669]">
                {KIND_ICONS[row.kind]}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-xs font-medium text-[#292907] truncate">
                  <HighlightedText text={result.item.title} indices={titleIndices} />
                </span>
                {result.item.subtitle && (
                  <span className="block text-[10px] text-[#737669] truncate">
                    {result.item.subtitle}
                  </span>
                )}
              </span>
              <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#F0F1E7] text-[10px] font-medium text-[#737669]">
                {result.item.tag}
              </span>
              {index === safeActiveIndex && (
                <CornerDownLeft className="shrink-0 w-3 h-3 text-gray-400" />
              )}
            </button>
          );
        })
      )}
    </div>
  );
}
