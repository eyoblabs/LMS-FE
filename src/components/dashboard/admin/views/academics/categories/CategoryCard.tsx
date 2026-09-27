"use client";

import React from "react";
import { BookOpen, Users, MoreHorizontal, Eye, Edit3, Trash2 } from "lucide-react";
import { AcademicCategory } from "@/types/admin/category";
import { useI18n, formatNumber, statusKey, CATEGORY_STATUS_KEY } from "@/i18n";

interface CategoryCardProps {
  category: AcademicCategory;
  onInspect: (cat: AcademicCategory) => void;
  onEdit: (cat: AcademicCategory) => void;
  onDelete: (id: string) => void;
}

export function CategoryCard({ category, onInspect, onEdit, onDelete }: CategoryCardProps) {
  const { t, language } = useI18n();
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2217] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs hover:shadow-md transition-all font-manrope space-y-4 relative group">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center font-bricolage font-bold text-white shadow-xs text-sm"
            style={{ backgroundColor: category.color || "#30402C" }}
          >
            {category.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bricolage font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD]">
                {category.name}
              </h3>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-[#F4F1E6] dark:bg-[#253320] text-[#7A8272] dark:text-[#9DA694]">
                {category.code}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#40572D] dark:text-[#A9DEA5]">
              {category.nameAmharic}
              {category.nameGeez && <span className="ml-1 text-[11px] text-[#7A8272]">({category.nameGeez})</span>}
            </p>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
          {menuOpen && (
            <div
              className="absolute right-0 top-8 z-30 w-36 py-1.5 bg-white dark:bg-[#1E261A] border border-[#E8E6DC] dark:border-[#2D3A26] rounded-xl shadow-lg animate-in fade-in zoom-in-95 duration-100 text-xs"
              onMouseLeave={() => setMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => { setMenuOpen(false); onInspect(category); }}
                className="w-full px-3 py-1.5 text-left text-[#1E281C] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2"
              >
                <Eye className="w-3.5 h-3.5" /> {t("adminCommon.inspect")}
              </button>
              <button
                type="button"
                onClick={() => { setMenuOpen(false); onEdit(category); }}
                className="w-full px-3 py-1.5 text-left text-[#1E281C] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2"
              >
                <Edit3 className="w-3.5 h-3.5" /> {t("adminCommon.edit")}
              </button>
              <button
                type="button"
                onClick={() => { setMenuOpen(false); onDelete(category.id); }}
                className="w-full px-3 py-1.5 text-left text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 flex items-center gap-2"
              >
                <Trash2 className="w-3.5 h-3.5" /> {t("adminCommon.delete")}
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="text-xs text-[#7A8272] dark:text-[#9DA694] line-clamp-2 leading-relaxed">
        {category.description}
      </p>

      <div className="pt-3 border-t border-[#F0EFEA] dark:border-[#2C3826] flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
            <BookOpen className="w-3.5 h-3.5 text-[#D9A441]" />
            {t("adminCategories.coursesCount", { n: formatNumber(category.courseCount, language) })}
          </span>
          <span className="flex items-center gap-1 text-[#7A8272] dark:text-[#9DA694]">
            <Users className="w-3.5 h-3.5" />
            {t("adminCategories.studentsCount", { n: formatNumber(category.studentCount, language) })}
          </span>
        </div>

        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
            category.status === "Active"
              ? "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2E1B] dark:text-[#A9DEA5]"
              : "bg-[#F3F2EE] text-[#7A8272]"
          }`}
        >
          {t(statusKey(CATEGORY_STATUS_KEY, category.status, CATEGORY_STATUS_KEY.Active))}
        </span>
      </div>
    </div>
  );
}
