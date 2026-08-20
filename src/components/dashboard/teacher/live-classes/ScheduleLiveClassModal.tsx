"use client";

import React, { useState } from "react";
import { X, Loader2, AlertTriangle } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { Course } from "@/types/teacher";

interface ScheduleLiveClassModalProps {
  courses: Course[];
  creating: boolean;
  onClose: () => void;
  onSubmit: (data: { courseId: string; title: string; scheduledAt: string }) => Promise<void>;
}

export function ScheduleLiveClassModal({
  courses,
  creating,
  onClose,
  onSubmit,
}: ScheduleLiveClassModalProps) {
  const [courseId, setCourseId] = useState("");
  const [title, setTitle] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");

  const handleCreate = () => {
    if (!courseId || !title.trim()) return;
    onSubmit({ courseId, title: title.trim(), scheduledAt });
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl border border-[#E0E2D7] w-full max-w-lg overflow-hidden animate-scaleUp max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-[#EFEEE7] flex items-center justify-between shrink-0">
          <h2 className="text-xl font-bold font-bricolage text-[#292907]">Schedule Live Class</h2>
          <button
            type="button"
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] hover:bg-black/5 transition-colors cursor-pointer"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Content */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">Course</label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-[#FCFCFA] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
            >
              <option value="">Select a course…</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">Session title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Module 6 — Recitation Workshop"
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA] placeholder-[#A1A397]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">Date</label>
              <input
                type="date"
                value={scheduledAt ? scheduledAt.split("T")[0] : ""}
                onChange={(e) => {
                  const dateVal = e.target.value;
                  const timeVal =
                    scheduledAt && scheduledAt.includes("T")
                      ? scheduledAt.split("T")[1]
                      : "10:00";
                  setScheduledAt(`${dateVal}T${timeVal}`);
                }}
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">Time</label>
              <input
                type="time"
                value={
                  scheduledAt && scheduledAt.includes("T")
                    ? scheduledAt.split("T")[1]
                    : ""
                }
                onChange={(e) => {
                  const dateVal =
                    scheduledAt && scheduledAt.includes("T")
                      ? scheduledAt.split("T")[0]
                      : new Date().toISOString().split("T")[0];
                  setScheduledAt(`${dateVal}T${e.target.value}`);
                }}
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">
                Duration (minutes)
              </label>
              <input
                type="number"
                defaultValue={90}
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">Module</label>
              <select
                defaultValue="Module 3"
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA]"
              >
                <option value="Module 1">Module 1</option>
                <option value="Module 2">Module 2</option>
                <option value="Module 3">Module 3</option>
                <option value="Module 4">Module 4</option>
                <option value="Module 5">Module 5</option>
                <option value="Module 6">Module 6</option>
              </select>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-[#38452E] cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 rounded accent-[#30402C] cursor-pointer"
              />
              Enable recording
            </label>
            <label className="flex items-center gap-2.5 text-xs font-semibold text-[#38452E] cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 rounded accent-[#30402C] cursor-pointer"
              />
              Allow student microphone access
            </label>
            <label className="flex items-center gap-2.5 text-xs font-semibold text-[#38452E] cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded accent-[#30402C] cursor-pointer"
              />
              Allow screen sharing by students
            </label>
          </div>

          {/* Yellow Notice Card */}
          <div className="bg-[#FDF6E2] border border-[#F5E4B3] rounded-2xl p-6 relative overflow-hidden flex flex-col items-center text-center space-y-3 mt-4">
            <span className="text-[10px] font-bold text-[#A67C1E] uppercase tracking-wider absolute top-4 right-4">
              Approval required
            </span>
            <div className="pt-2">
              <AlertTriangle className="w-24 h-24 text-[#D9A441] stroke-[1.5] mx-auto" />
            </div>
            <p className="text-xs font-medium text-[#6B5526] max-w-sm leading-relaxed">
              New live sessions for Long-Term Programs require Gemgami approval before they appear to students.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#FAFAF6] border-t border-[#EFEEE7] flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            className="px-5 py-2.5 border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="px-5 py-2.5 bg-[#30402C] text-white text-xs font-bold rounded-xl hover:bg-[#42563A] transition-colors disabled:opacity-50 flex items-center gap-1.5 shadow-xs cursor-pointer"
            disabled={creating || !courseId || !title.trim()}
            onClick={handleCreate}
          >
            {creating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
            {creating ? "Requesting..." : "Request Approval"}
          </button>
        </div>
      </div>
    </ModalPortal>
  );
}
