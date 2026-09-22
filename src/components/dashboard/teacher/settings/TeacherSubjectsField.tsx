"use client";

import React, { useState } from "react";
import { X, Plus } from "lucide-react";

interface TeacherSubjectsFieldProps {
  subjects: string[];
  onRemoveSubject: (sub: string) => void;
  onAddSubject: (sub: string) => void;
}

export function TeacherSubjectsField({
  subjects,
  onRemoveSubject,
  onAddSubject,
}: TeacherSubjectsFieldProps) {
  const [newSubject, setNewSubject] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    if (newSubject.trim()) {
      onAddSubject(newSubject.trim());
      setNewSubject("");
      setIsAdding(false);
    }
  };

  return (
    <div>
      <label className="block text-xs font-bold text-[#38452E] dark:text-[#C5CEBC] mb-1.5">
        Subjects taught
      </label>
      <div className="w-full p-2.5 border border-[#C9D1B9] dark:border-[#384333] rounded-xl bg-[#FCFCFA] dark:bg-[#161D13] flex flex-wrap items-center gap-2">
        {subjects.map((sub) => (
          <span
            key={sub}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-[#20291B] border border-[#D5D8CB] dark:border-[#2E3B27] text-[#292907] dark:text-[#E8EFE4] rounded-lg text-xs font-medium shadow-2xs"
          >
            {sub}
            <button
              type="button"
              onClick={() => onRemoveSubject(sub)}
              className="text-[#77796E] hover:text-red-600 transition-colors cursor-pointer"
              aria-label={`Remove ${sub}`}
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}

        {isAdding ? (
          <div className="inline-flex items-center gap-1">
            <input
              type="text"
              autoFocus
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAdd())}
              placeholder="Subject..."
              className="px-2 py-1 text-xs border border-[#C9D1B9] rounded-md bg-white dark:bg-[#20291B] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAdd}
              className="px-2 py-1 bg-[#30402C] text-white text-xs rounded-md"
            >
              Add
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs text-[#526346] dark:text-[#A0C093] hover:underline cursor-pointer"
          >
            <Plus className="w-3 h-3" /> Add
          </button>
        )}
      </div>
    </div>
  );
}
