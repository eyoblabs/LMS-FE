"use client";

import React, { useState } from "react";
import { X, Layers, Save } from "lucide-react";
import { AcademicCourseType, CreateCourseTypePayload, CourseDeliveryMode } from "@/types/admin/courseType";
import { useI18n } from "@/i18n";
import { DELIVERY_MODE_LABEL_KEY, DELIVERY_FILTERS } from "./courseTypeKeys";

interface CourseTypeFormModalProps {
  courseType: AcademicCourseType | null;
  onSave: (payload: CreateCourseTypePayload) => void;
  onCancel: () => void;
}

export function CourseTypeFormModal({ courseType, onSave, onCancel }: CourseTypeFormModalProps) {
  const { t } = useI18n();
  const [name, setName] = useState(courseType?.name || "");
  const [nameAmharic, setNameAmharic] = useState(courseType?.nameAmharic || "");
  const [code, setCode] = useState(courseType?.code || "");
  const [deliveryMode, setDeliveryMode] = useState<CourseDeliveryMode>(courseType?.deliveryMode || "Live");
  const [description, setDescription] = useState(courseType?.description || "");
  const [hasCertificate, setHasCertificate] = useState(courseType ? courseType.hasCertificate : true);
  const [hasAttendance, setHasAttendance] = useState(courseType ? courseType.hasAttendance : true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      nameAmharic: nameAmharic.trim() || undefined,
      code: code.trim() || undefined,
      deliveryMode,
      description: description.trim() || undefined,
      hasCertificate,
      hasAttendance,
      status: "Active",
    });
  };

  const inputClass =
    "w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C]";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs font-manrope">
      <div className="bg-white dark:bg-[#1C2618] border border-[#E8E6DC] dark:border-[#2D3A26] rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-5 border-b border-[#EBE8DC] dark:border-[#2C3826]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#EAF1E7] dark:bg-[#253520] text-[#2C5228] dark:text-[#A9DEA5]">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
                {courseType ? t("adminCourseTypes.formEditTitle") : t("adminCourseTypes.formAddTitle")}
              </h3>
              <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">{t("adminCourseTypes.formSubtitle")}</p>
            </div>
          </div>
          <button type="button" onClick={onCancel} className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
              {t("adminCourseTypes.labelNameEn")}
            </label>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder={t("adminCourseTypes.phNameEn")} className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminCourseTypes.labelNameAm")}</label>
              <input type="text" value={nameAmharic} onChange={(e) => setNameAmharic(e.target.value)} placeholder={t("adminCourseTypes.phNameAm")} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminCourseTypes.labelDelivery")}</label>
              <select value={deliveryMode} onChange={(e) => setDeliveryMode(e.target.value as CourseDeliveryMode)} className={inputClass}>
                {DELIVERY_FILTERS.filter((mode): mode is CourseDeliveryMode => mode !== "All").map((mode) => (
                  <option key={mode} value={mode}>
                    {t(DELIVERY_MODE_LABEL_KEY[mode])}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminCourseTypes.labelCode")}</label>
            <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder={t("adminCourseTypes.phCode")} className={inputClass} />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminCourseTypes.labelDescription")}</label>
            <textarea rows={2.5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder={t("adminCourseTypes.phDescription")} className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <label className="flex items-center gap-2 text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] cursor-pointer">
              <input type="checkbox" checked={hasCertificate} onChange={(e) => setHasCertificate(e.target.checked)} className="rounded text-[#30402C]" />
              {t("adminCourseTypes.labelIssuesCertificate")}
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] cursor-pointer">
              <input type="checkbox" checked={hasAttendance} onChange={(e) => setHasAttendance(e.target.checked)} className="rounded text-[#30402C]" />
              {t("adminCourseTypes.labelTracksAttendance")}
            </label>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#EBE8DC] dark:border-[#2C3826]">
            <button type="button" onClick={onCancel} className="px-3.5 py-2 text-xs font-semibold text-[#7A8272] hover:text-[#1E281C] cursor-pointer">
              {t("adminCommon.cancel")}
            </button>
            <button type="submit" disabled={!name.trim()} className="px-4 py-2 bg-[#30402C] hover:bg-[#3D5238] disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer">
              <Save className="w-3.5 h-3.5" />
              {courseType ? t("adminCourseTypes.saveChanges") : t("adminCourseTypes.createModality")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
