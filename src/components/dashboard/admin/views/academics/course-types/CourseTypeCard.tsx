"use client";

import React, { useState } from "react";
import { BookOpen, Users, MoreHorizontal, Eye, Edit3, Trash2, Award, Clock } from "lucide-react";
import { AcademicCourseType, CourseDeliveryMode } from "@/types/admin/courseType";
import { useI18n, formatNumber, type TranslationKey } from "@/i18n";

interface CourseTypeCardProps {
  courseType: AcademicCourseType;
  onInspect: (t: AcademicCourseType) => void;
  onEdit: (t: AcademicCourseType) => void;
  onDelete: (id: string) => void;
}

/** `CourseDeliveryMode` is a fixed backend enum — map it, never compare translated text. */
const DELIVERY_MODE_LABEL_KEY: Record<CourseDeliveryMode, TranslationKey> = {
  Live: "adminCourseTypes.modeLive",
  "Self-Paced": "adminStatus.selfPaced",
  Hybrid: "adminCourseTypes.modeHybrid",
  "Traditional Gubaye": "adminCourseTypes.modeTraditionalGubaye",
  Audit: "adminCourseTypes.modeAudit",
};

export function CourseTypeCard({ courseType, onInspect, onEdit, onDelete }: CourseTypeCardProps) {
  const { t, language } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs hover:shadow-md transition-all font-manrope space-y-4 relative group">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center font-bricolage font-bold text-white shadow-xs text-xs"
            style={{ backgroundColor: courseType.color || "#30402C" }}
          >
            {courseType.deliveryMode.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bricolage font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD]">
                {courseType.name}
              </h3>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-[#F4F1E6] dark:bg-[#253320] text-[#7A8272] dark:text-[#9DA694]">
                {courseType.code}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#40572D] dark:text-[#A9DEA5]">
              {courseType.nameAmharic}
            </p>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
            title={t("adminCommon.moreActions")}
            aria-label={t("adminCommon.moreActions")}
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
          {menuOpen && (
            <div
              className="absolute right-0 top-8 z-30 w-36 py-1.5 bg-white dark:bg-[#1E261A] border border-[#E8E6DC] dark:border-[#2D3A26] rounded-xl shadow-lg text-xs"
              onMouseLeave={() => setMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => { setMenuOpen(false); onInspect(courseType); }}
                className="w-full px-3 py-1.5 text-left text-[#1E281C] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2"
              >
                <Eye className="w-3.5 h-3.5" /> {t("adminCommon.inspect")}
              </button>
              <button
                type="button"
                onClick={() => { setMenuOpen(false); onEdit(courseType); }}
                className="w-full px-3 py-1.5 text-left text-[#1E281C] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2"
              >
                <Edit3 className="w-3.5 h-3.5" /> {t("adminCommon.edit")}
              </button>
              <button
                type="button"
                onClick={() => { setMenuOpen(false); onDelete(courseType.id); }}
                className="w-full px-3 py-1.5 text-left text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center gap-2"
              >
                <Trash2 className="w-3.5 h-3.5" /> {t("adminCommon.delete")}
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="text-xs text-[#7A8272] dark:text-[#9DA694] line-clamp-2 leading-relaxed">
        {courseType.description}
      </p>

      {/* Feature Badges */}
      <div className="flex items-center gap-2 flex-wrap text-[10px]">
        {courseType.hasCertificate && (
          <span className="px-2 py-0.5 rounded-md bg-[#FBF7EE] text-[#D9A441] dark:bg-[#2A2619] font-semibold flex items-center gap-1">
            <Award className="w-3 h-3" /> {t("adminCourseTypes.badgeCertificate")}
          </span>
        )}
        {courseType.hasAttendance && (
          <span className="px-2 py-0.5 rounded-md bg-[#EFF4EA] text-[#40572D] dark:bg-[#222E1B] font-semibold flex items-center gap-1">
            <Clock className="w-3 h-3" /> {t("adminCourseTypes.badgeAttendance")}
          </span>
        )}
      </div>

      <div className="pt-3 border-t border-[#F0EFEA] dark:border-[#2C3826] flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
            <BookOpen className="w-3.5 h-3.5 text-[#D9A441]" />
            {t("adminCourseTypes.coursesCount", { n: formatNumber(courseType.courseCount, language) })}
          </span>
          <span className="flex items-center gap-1 text-[#7A8272] dark:text-[#9DA694]">
            <Users className="w-3.5 h-3.5" />
            {t("adminCourseTypes.studentsCount", { n: formatNumber(courseType.studentCount, language) })}
          </span>
        </div>

        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2E1B] dark:text-[#A9DEA5]">
          {t(DELIVERY_MODE_LABEL_KEY[courseType.deliveryMode])}
        </span>
      </div>
    </div>
  );
}
