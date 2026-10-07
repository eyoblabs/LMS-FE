"use client";

import { StudentGlobalSearch } from "../search/StudentGlobalSearch";

interface StudentSearchBarProps {
  className?: string;
  autoFocus?: boolean;
  onClearCallback?: () => void;
}

export function StudentSearchBar({
  className = "",
  autoFocus = false,
  onClearCallback,
}: StudentSearchBarProps) {
  return (
    <StudentGlobalSearch
      className={className}
      autoFocus={autoFocus}
      onNavigate={onClearCallback}
    />
  );
}
