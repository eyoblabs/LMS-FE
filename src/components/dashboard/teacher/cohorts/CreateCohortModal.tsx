"use client";

import React, { useState } from "react";
import { X, Loader2 } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { Course } from "@/types/teacher";
import { useI18n } from "@/i18n";

interface CreateCohortModalProps {
  courses: Course[];
  creating: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    courseId: string;
    maxStudents?: number;
    startsAt?: string;
    endsAt?: string;
  }) => Promise<void>;
}

export function CreateCohortModal({
  courses,
  creating,
  onClose,
  onSubmit,
}: CreateCohortModalProps) {
  const [name, setName] = useState("");
  const [courseId, setCourseId] = useState("");
  const [maxStudents, setMaxStudents] = useState("");
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const { t } = useI18n();

  const handleCreate = async () => {
    if (!name.trim() || !courseId) return;
    await onSubmit({
      name: name.trim(),
      courseId,
      maxStudents: maxStudents ? Number(maxStudents) : undefined,
      startsAt: startsAt ? new Date(startsAt).toISOString() : undefined,
      endsAt: endsAt ? new Date(endsAt).toISOString() : undefined,
    });
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 max-h-[85vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
              {t("cohorts.newCohortEyebrow")}
            </span>
            <h2 className="text-lg font-bold font-bricolage text-[#292907]">{t("cohorts.createTitle")}</h2>
          </div>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("cohorts.nameLabel")}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("cohorts.namePlaceholder")}
              className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("cohorts.courseLabel")}</label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
            >
              <option value="">{t("cohorts.selectCoursePlaceholder")}</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">
              {t("cohorts.maxStudentsLabel")}
            </label>
            <input
              type="number"
              min={1}
              value={maxStudents}
              onChange={(e) => setMaxStudents(e.target.value)}
              placeholder={t("cohorts.leaveBlankForUnlimited")}
              className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("cohorts.startsAtLabel")}</label>
              <input
                type="datetime-local"
                value={startsAt}
                onChange={(e) => setStartsAt(e.target.value)}
                className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">
                {t("cohorts.endsAtLabel")}
              </label>
              <input
                type="datetime-local"
                value={endsAt}
                onChange={(e) => setEndsAt(e.target.value)}
                className="w-full px-3 py-2.5 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="px-4 py-2 border border-[#D8D8CC] rounded-lg text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors"
              onClick={onClose}
            >
              {t("cohorts.cancel")}
            </button>
            <button
              type="button"
              className="px-4 py-2 bg-[#30402C] text-white rounded-lg text-xs font-bold hover:bg-[#42563A] transition-colors disabled:opacity-50"
              disabled={creating || !name.trim() || !courseId}
              onClick={handleCreate}
            >
              {creating && <Loader2 className="w-3.5 h-3.5 inline animate-spin mr-1" />}
              {t("cohorts.createButton")}
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
