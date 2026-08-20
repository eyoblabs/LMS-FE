"use client";

import React from "react";
import { QuestionType, QUESTION_TYPES } from "./types";

interface QuestionTypeTabsProps {
  selectedType: QuestionType;
  onSelectType: (type: QuestionType) => void;
}

export function QuestionTypeTabs({ selectedType, onSelectType }: QuestionTypeTabsProps) {
  return (
    <div>
      <label className="block text-xs font-bold text-[#38452E] mb-2">
        Question type
      </label>
      <div className="flex flex-wrap gap-2">
        {QUESTION_TYPES.map((type) => {
          const isActive = selectedType === type;
          return (
            <button
              key={type}
              type="button"
              onClick={() => onSelectType(type)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                isActive
                  ? "bg-[#E4ECD8] text-[#30402C] border-[#567440] shadow-xs"
                  : "bg-white text-[#565950] border-[#E2E4D9] hover:bg-[#F6F7F0]"
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>
    </div>
  );
}
