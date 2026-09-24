"use client";

import React from "react";
import { ProgramType, ProgramStatus } from "@/types/admin/academics";

export interface ProgramFormValues {
  name: string;
  nameAmharic: string;
  code: string;
  type: ProgramType;
  duration: string;
  leadInstructor: string;
  status: ProgramStatus;
  description: string;
}

interface ProgramFormFieldsProps {
  values: ProgramFormValues;
  setField: <K extends keyof ProgramFormValues>(key: K, value: ProgramFormValues[K]) => void;
}

export function ProgramFormFields({ values, setField }: ProgramFormFieldsProps) {
  return (
    <div className="space-y-4 text-xs font-manrope">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            Program Name (English)
          </label>
          <input
            type="text"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="e.g. Zema Bet — Liturgical Chants"
            required
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            Name in Ge&apos;ez / Amharic
          </label>
          <input
            type="text"
            value={values.nameAmharic}
            onChange={(e) => setField("nameAmharic", e.target.value)}
            placeholder="e.g. ዜማ ቤት"
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            Program Code
          </label>
          <input
            type="text"
            value={values.code}
            onChange={(e) => setField("code", e.target.value)}
            placeholder="PROG-ZEMA-01"
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            Program Type
          </label>
          <select
            value={values.type}
            onChange={(e) => setField("type", e.target.value as ProgramType)}
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25] cursor-pointer"
          >
            <option value="long_term">Traditional Track</option>
            <option value="diploma">Diploma</option>
            <option value="certificate">Certificate</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            Duration
          </label>
          <input
            type="text"
            value={values.duration}
            onChange={(e) => setField("duration", e.target.value)}
            placeholder="e.g. 3 Years"
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            Lead Instructor
          </label>
          <input
            type="text"
            value={values.leadInstructor}
            onChange={(e) => setField("leadInstructor", e.target.value)}
            placeholder="e.g. Memhir Solomon"
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>
        <div className="space-y-1.5">
          <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
            Offering Status
          </label>
          <select
            value={values.status}
            onChange={(e) => setField("status", e.target.value as ProgramStatus)}
            className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25] cursor-pointer"
          >
            <option value="Active">Active</option>
            <option value="Draft">Draft</option>
            <option value="Review">Under Review</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
          Description & Objectives
        </label>
        <textarea
          rows={3}
          value={values.description}
          onChange={(e) => setField("description", e.target.value)}
          placeholder="Overview of the curriculum, theological foundation, and scope..."
          className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25] resize-none"
        />
      </div>
    </div>
  );
}
