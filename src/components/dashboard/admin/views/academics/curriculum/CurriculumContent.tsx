"use client";

import React from "react";
import { BookMarked } from "lucide-react";
import { CurriculumModule } from "@/types/admin/academics";
import { useI18n } from "@/i18n";
import { CurriculumCard } from "./CurriculumCard";
import { CurriculumTable } from "./CurriculumTable";

interface CurriculumContentProps {
  modules: CurriculumModule[];
  viewMode: "grid" | "table";
  isLoading: boolean;
  onInspect: (module: CurriculumModule) => void;
  onEdit: (module: CurriculumModule) => void;
  onDelete: (id: string) => void;
}

export function CurriculumContent({
  modules,
  viewMode,
  isLoading,
  onInspect,
  onEdit,
  onDelete,
}: CurriculumContentProps) {
  const { t } = useI18n();

  if (modules.length === 0) {
    return (
      <div className="p-12 text-center bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs">
        <BookMarked className="w-8 h-8 mx-auto text-[#7A8272] opacity-40 mb-2" />
        <h3 className="font-bold text-sm text-[#1E281C] dark:text-[#ECE9DD]">
          {t("adminCurriculum.emptyTitle")}
        </h3>
        <p className="text-xs text-[#7B8573] dark:text-[#9DA694] mt-1">
          {t("adminCurriculum.emptyHint")}
        </p>
      </div>
    );
  }

  if (viewMode === "grid") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modules.map((mod) => (
          <CurriculumCard
            key={mod.id}
            module={mod}
            onInspect={onInspect}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    );
  }

  return (
    <CurriculumTable
      modules={modules}
      isLoading={isLoading}
      onInspect={onInspect}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}
