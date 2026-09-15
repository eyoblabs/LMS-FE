"use client";

import { cn } from "@/lib/utils";
import type { ContentKind } from "../types";

interface TypeFilterChipsProps {
  options: Array<"All" | ContentKind>;
  value: "All" | ContentKind;
  counts?: Partial<Record<"All" | ContentKind, number>>;
  onChange: (value: "All" | ContentKind) => void;
}

export function TypeFilterChips({ options, value, counts, onChange }: TypeFilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = value === option;
        const count = counts?.[option];
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors",
              active
                ? "border-[#152A21] bg-[#152A21] text-white"
                : "border-[#E8E6DC] bg-white text-[#556B3A] hover:border-[#C9D1B9]",
            )}
          >
            {option}
            {count !== undefined ? ` (${count})` : ""}
          </button>
        );
      })}
    </div>
  );
}
