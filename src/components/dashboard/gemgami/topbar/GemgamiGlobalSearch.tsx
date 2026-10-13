"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import Fuse from "fuse.js";
import { useDebounce } from "@/hooks/useDebounce";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import {
  GemgamiSearchRecord,
  GEMGAMI_DEFAULT_SEARCH_RECORDS,
  GEMGAMI_FUSE_OPTIONS,
} from "@/lib/search/gemgamiSearch";
import { GemgamiSearchDropdown } from "./GemgamiSearchDropdown";

interface GemgamiGlobalSearchProps {
  className?: string;
  autoFocus?: boolean;
  onNavigate?: () => void;
}

export function GemgamiGlobalSearch({
  className = "",
  autoFocus = false,
  onNavigate,
}: GemgamiGlobalSearchProps) {
  const router = useRouter();
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const debouncedQuery = useDebounce(query, 200);

  const fuse = useMemo(
    () => new Fuse(GEMGAMI_DEFAULT_SEARCH_RECORDS, GEMGAMI_FUSE_OPTIONS),
    []
  );

  const searchResults = useMemo(() => {
    const trimmed = debouncedQuery.trim();
    if (!trimmed) return [];
    return fuse.search(trimmed).map((res) => res.item).slice(0, 8);
  }, [fuse, debouncedQuery]);

  const safeActiveIndex = Math.min(activeIndex, Math.max(searchResults.length - 1, 0));

  useEffect(() => {
    itemRefs.current[safeActiveIndex]?.scrollIntoView({ block: "nearest" });
  }, [safeActiveIndex]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    const handleGlobalShortcuts = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };
    window.addEventListener("keydown", handleGlobalShortcuts);
    return () => window.removeEventListener("keydown", handleGlobalShortcuts);
  }, []);

  const handleSelect = (record: GemgamiSearchRecord) => {
    setIsOpen(false);
    setQuery("");
    onNavigate?.();
    router.push(record.href);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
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
      if (target) handleSelect(target);
    }
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <div className="relative w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#77796E] dark:text-[#A8AB9D] pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={isOpen && Boolean(query.trim())}
          aria-controls="gemgami-search-dropdown"
          aria-autocomplete="list"
          autoFocus={autoFocus}
          value={query}
          onFocus={() => {
            if (query.trim()) setIsOpen(true);
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(Boolean(e.target.value.trim()));
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder={t("gemgamiHeader.searchPlaceholder")}
          className="w-full pl-9 pr-14 py-1.5 rounded-xl text-xs bg-white dark:bg-[#242B1F] border border-[#E8E6DC] dark:border-[#333A2E] text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#A8AB9D] focus:outline-hidden focus:ring-1 focus:ring-[#30402C] shadow-2xs"
        />

        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setIsOpen(false);
                inputRef.current?.focus();
              }}
              className="p-1 rounded-full text-[#77796E] hover:bg-gray-100 dark:hover:bg-[#2F3728] transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold text-[#8C9283] bg-[#F2EFE9] dark:bg-[#2E3628] border border-[#E5E2D8] dark:border-[#3A4533]">
              ⌘K
            </kbd>
          )}
        </div>
      </div>

      {isOpen && Boolean(query.trim()) && (
        <GemgamiSearchDropdown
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
