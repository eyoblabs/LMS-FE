"use client";

import React, { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { Course } from "@/types/teacher";

interface CreateAssignmentModalProps {
  courses: Course[];
  creating: boolean;
  onClose: () => void;
  onSubmit: (data: {
    courseId: string;
    title: string;
    description: string;
    totalPoints: number;
    dueDate: string;
  }) => Promise<void>;
}

export function CreateAssignmentModal({
  courses,
  creating,
  onClose,
  onSubmit,
}: CreateAssignmentModalProps) {
  const [courseId, setCourseId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [totalPoints, setTotalPoints] = useState(100);
  const [dueDate, setDueDate] = useState("");

  const handleCreate = async () => {
    if (!courseId || !title.trim() || !dueDate) return;
    await onSubmit({
      courseId,
      title: title.trim(),
      description,
      totalPoints,
      dueDate,
    });
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl border border-[#E0E2D7] w-full max-w-lg overflow-hidden animate-scaleUp max-h-[85vh] flex flex-col">
        <div className="px-6 py-4 border-b border-[#EFEEE7] flex items-center justify-between bg-[#FAFAF6] shrink-0">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
              NEW ASSIGNMENT
            </span>
            <h2 className="text-base font-bold font-bricolage text-[#292907]">
              Create an assignment
            </h2>
          </div>
          <button
            type="button"
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] hover:bg-black/5 transition-colors cursor-pointer"
            onClick={onClose}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 overflow-y-auto">
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">Course</label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-sm bg-[#FCFCFA] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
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
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">
              Assignment title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Ge’ez Grammar Essay"
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">
              Instructions / Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write detailed instructions for your students..."
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA] resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">
                Total points
              </label>
              <input
                type="number"
                value={totalPoints}
                onChange={(e) => setTotalPoints(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">Due date</label>
              <input
                type="datetime-local"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA]"
              />
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#FAFAF6] border-t border-[#EFEEE7] flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            className="px-4 py-2 text-xs font-bold text-[#57743F] hover:bg-black/5 rounded-xl transition-colors cursor-pointer"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="px-5 py-2.5 bg-[#30402C] text-white text-xs font-bold rounded-xl hover:bg-[#42563A] transition-colors disabled:opacity-50 flex items-center gap-1.5 shadow-xs cursor-pointer"
            disabled={creating || !courseId || !title.trim() || !dueDate}
            onClick={handleCreate}
          >
            {creating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
            {creating ? "Creating..." : "Create Assignment"}
          </button>
        </div>
      </div>
    </ModalPortal>
  );
}
