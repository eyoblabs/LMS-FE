"use client";

import React from "react";
import { CurriculumStatus } from "@/types/admin/academics";
import { CurriculumFormValues } from "./CurriculumFormModal";

interface CurriculumFormGeneralFieldsProps {
  values: CurriculumFormValues;
  programsList: { id: string; name: string }[];
  onChange: <K extends keyof CurriculumFormValues>(field: K, value: CurriculumFormValues[K]) => void;
}

export function CurriculumFormGeneralFields({
  values,
  programsList,
  onChange,
}: CurriculumFormGeneralFieldsProps) {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            Module Code *
          </label>
          <input
            type="text"
            required
            value={values.code}
            onChange={(e) => onChange("code", e.target.value)}
            placeholder="e.g. ZEMA-CURR-101"
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs font-mono text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            Academic Program Track *
          </label>
          <select
            value={values.programId}
            onChange={(e) => onChange("programId", e.target.value)}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden cursor-pointer"
          >
            {programsList.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            Module Title (English) *
          </label>
          <input
            type="text"
            required
            value={values.title}
            onChange={(e) => onChange("title", e.target.value)}
            placeholder="e.g. Yaredic Hymnody: Digua Fundamentals"
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            Title in Amharic / Ge&apos;ez *
          </label>
          <input
            type="text"
            required
            value={values.titleAmharic}
            onChange={(e) => onChange("titleAmharic", e.target.value)}
            placeholder="e.g. ድጓ መሰረታዊ ዜማ እና ምልክት"
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            Lifecycle Status
          </label>
          <select
            value={values.status}
            onChange={(e) => onChange("status", e.target.value as CurriculumStatus)}
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden cursor-pointer"
          >
            <option value="Active">Active</option>
            <option value="Draft">Draft</option>
            <option value="Review">Review</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
        <div>
          <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
            Prerequisites (comma-separated codes)
          </label>
          <input
            type="text"
            value={values.prerequisitesStr}
            onChange={(e) => onChange("prerequisitesStr", e.target.value)}
            placeholder="e.g. ZEMA-CURR-101, Basic Ge'ez Reading"
            className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
          />
        </div>
      </div>

      <div>
        <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
          Module Description & Objectives
        </label>
        <textarea
          rows={3}
          value={values.description}
          onChange={(e) => onChange("description", e.target.value)}
          placeholder="Brief summary of the module's objectives, historical context, and liturgical importance..."
          className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden resize-none"
        />
      </div>
    </>
  );
}
