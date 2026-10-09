"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";

interface CourseEmptyStateProps {
  activeCategory: string;
  onResetCategory: () => void;
}

export function CourseEmptyState({ activeCategory, onResetCategory }: CourseEmptyStateProps) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#babab4]/40 bg-white/60 p-12 text-center">
      <div className="mb-4 flex h-20 w-20 items-center justify-center">
        <Image
          src="/icons/icons8-magnifying-glass-transparent.gif"
          alt={t("landing.courseEmpty.imageAlt")}
          width={72}
          height={72}
          unoptimized
          className="object-contain"
        />
      </div>
      <h3 className="mb-2 font-bricolage text-2xl font-bold text-[#292907]">
        {t("landing.courseEmpty.title")}
      </h3>
      <p className="mb-6 max-w-md font-sans text-sm text-[#575757] md:text-base">
        {activeCategory === "all"
          ? t("landing.courseEmpty.bodyAll")
          : t("landing.courseEmpty.bodyCategory", { category: activeCategory })}
      </p>
      {activeCategory !== "all" && (
        <Button
          onClick={onResetCategory}
          className="rounded-[40px] bg-[#292907] px-8 py-3 font-sans text-sm font-semibold text-white hover:bg-[#3d3e0b]"
        >
          {t("landing.courseEmpty.browseAll")}
        </Button>
      )}
    </div>
  );
}
