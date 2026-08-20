"use client";

import React from "react";

interface StudentTableHeaderProps {
  allSelected: boolean;
  onToggleSelectAll: () => void;
}

export function StudentTableHeader({
  allSelected,
  onToggleSelectAll,
}: StudentTableHeaderProps) {
  return (
    <thead>
      <tr className="border-b border-[#E8E6DC] bg-[#FAF9F3] text-[10px] font-bold text-[#77796E] uppercase tracking-wider">
        <th className="py-3 px-4 w-10">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={onToggleSelectAll}
            className="rounded border-gray-300 accent-[#30402C] cursor-pointer"
          />
        </th>
        <th className="py-3 px-4">Student</th>
        <th className="py-3 px-4">Course</th>
        <th className="py-3 px-4">Progress</th>
        <th className="py-3 px-4">Attendance</th>
        <th className="py-3 px-4">Grade</th>
        <th className="py-3 px-4">Last Activity</th>
        <th className="py-3 px-4 text-right">Action</th>
      </tr>
    </thead>
  );
}
