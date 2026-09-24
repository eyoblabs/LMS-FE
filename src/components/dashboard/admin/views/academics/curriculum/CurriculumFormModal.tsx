"use client";

import React, { useState } from "react";
import { X, Sparkles } from "lucide-react";
import { CurriculumModule, CurriculumStatus } from "@/types/admin/academics";

interface CurriculumFormModalProps {
  module: CurriculumModule | null;
  programsList: { id: string; name: string }[];
  onSave: (data: Omit<CurriculumModule, "id" | "updatedAt">) => void;
  onCancel: () => void;
}

export function CurriculumFormModal({
  module,
  programsList,
  onSave,
  onCancel,
}: CurriculumFormModalProps) {
  const [code, setCode] = useState(module?.code || "");
  const [title, setTitle] = useState(module?.title || "");
  const [titleAmharic, setTitleAmharic] = useState(module?.titleAmharic || "");
  const [programId, setProgramId] = useState(module?.programId || programsList[0]?.id || "prog-zema");
  const [academicYear, setAcademicYear] = useState(module?.academicYear || 1);
  const [semester, setSemester] = useState(module?.semester || 1);
  const [credits, setCredits] = useState(module?.credits || 4);
  const [lectureHours, setLectureHours] = useState(module?.lectureHours || 32);
  const [practicalHours, setPracticalHours] = useState(module?.practicalHours || 32);
  const [passingScore, setPassingScore] = useState(module?.passingScore || 75);
  const [totalLessons, setTotalLessons] = useState(module?.totalLessons || 20);
  const [competenciesStr, setCompetenciesStr] = useState(module?.competencies?.join(", ") || "");
  const [prerequisitesStr, setPrerequisitesStr] = useState(module?.prerequisites?.join(", ") || "");
  const [assessmentMethod, setAssessmentMethod] = useState(
    module?.assessmentMethod || "Oral Chanting Exam + Written Assessment"
  );
  const [status, setStatus] = useState<CurriculumStatus>(module?.status || "Active");
  const [description, setDescription] = useState(module?.description || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !code.trim()) return;

    const selectedProg = programsList.find((p) => p.id === programId);
    const programName = selectedProg?.name || "Traditional Liturgical Track";

    const competencies = competenciesStr
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);

    const prerequisites = prerequisitesStr
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);

    onSave({
      code: code.trim(),
      title: title.trim(),
      titleAmharic: titleAmharic.trim(),
      programId,
      programName,
      academicYear,
      semester,
      credits,
      lectureHours,
      practicalHours,
      passingScore,
      totalLessons,
      competencies,
      prerequisites,
      assessmentMethod,
      status,
      description: description.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center font-manrope"
      onClick={onCancel}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md" />
      <div
        className="relative w-full max-w-2xl max-h-[90vh] bg-white dark:bg-[#182016] rounded-2xl shadow-2xl flex flex-col border border-[#EFEEE7] dark:border-[#2C3826] m-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#EFEEE7] dark:border-[#2C3826] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]">
              <Sparkles className="w-4 h-4 text-[#D9A441]" />
            </div>
            <div>
              <h3 className="font-bold font-bricolage text-base text-[#1E281C] dark:text-[#ECE9DD]">
                {module ? "Edit Curriculum Module" : "New Curriculum Module"}
              </h3>
              <p className="text-[11px] text-[#7B8573] dark:text-[#9DA694]">
                Define learning outcomes, semester cadence, and liturgical requirements.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="p-1.5 rounded-lg text-[#7B8573] hover:text-[#292907] dark:hover:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Module Code *
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. ZEMA-CURR-101"
                className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs font-mono text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Academic Program Track *
              </label>
              <select
                value={programId}
                onChange={(e) => setProgramId(e.target.value)}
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
                value={title}
                onChange={(e) => setTitle(e.target.value)}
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
                value={titleAmharic}
                onChange={(e) => setTitleAmharic(e.target.value)}
                placeholder="e.g. ድጓ መሰረታዊ ዜማ እና ምልክት"
                className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Academic Year
              </label>
              <input
                type="number"
                min={1}
                max={6}
                value={academicYear}
                onChange={(e) => setAcademicYear(Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Semester
              </label>
              <input
                type="number"
                min={1}
                max={4}
                value={semester}
                onChange={(e) => setSemester(Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Credits
              </label>
              <input
                type="number"
                min={1}
                max={12}
                value={credits}
                onChange={(e) => setCredits(Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Total Lessons
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={totalLessons}
                onChange={(e) => setTotalLessons(Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Lecture Hours
              </label>
              <input
                type="number"
                min={0}
                value={lectureHours}
                onChange={(e) => setLectureHours(Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Practical / Chanting Hours
              </label>
              <input
                type="number"
                min={0}
                value={practicalHours}
                onChange={(e) => setPracticalHours(Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Pass Mark (%)
              </label>
              <input
                type="number"
                min={50}
                max={100}
                value={passingScore}
                onChange={(e) => setPassingScore(Number(e.target.value))}
                className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
              Competencies (comma-separated)
            </label>
            <input
              type="text"
              value={competenciesStr}
              onChange={(e) => setCompetenciesStr(e.target.value)}
              placeholder="e.g. Milikit Notation, Ge'ez Notation, Araray Chants"
              className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Evaluation & Assessment Method
              </label>
              <input
                type="text"
                value={assessmentMethod}
                onChange={(e) => setAssessmentMethod(e.target.value)}
                placeholder="e.g. Oral Chanting Exam + Written Milikit Reading"
                className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Lifecycle Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as CurriculumStatus)}
                className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden cursor-pointer"
              >
                <option value="Active">Active</option>
                <option value="Draft">Draft</option>
                <option value="Review">Review</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
              Prerequisites (comma-separated codes)
            </label>
            <input
              type="text"
              value={prerequisitesStr}
              onChange={(e) => setPrerequisitesStr(e.target.value)}
              placeholder="e.g. ZEMA-CURR-101, Basic Ge'ez Reading"
              className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block font-bold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
              Module Description & Objectives
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief summary of the module's objectives, historical context, and liturgical importance..."
              className="w-full px-3 py-2 bg-[#FAF9F5] dark:bg-[#1C2419] border border-[#E0DED4] dark:border-[#2D3A27] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-hidden resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#EFEEE7] dark:border-[#2C3826]">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2A3424] text-[#292907] dark:text-[#ECE9DD] rounded-xl font-semibold hover:bg-black/5 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#283C25] hover:bg-[#1E2E1B] text-white rounded-xl font-bold transition-colors cursor-pointer shadow-xs"
            >
              {module ? "Save Changes" : "Create Module"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
