"use client";

import React from "react";
import { FileText, Headphones, CirclePlay, Download } from "lucide-react";
import { useI18n, type TranslationKey } from "@/i18n";

export interface LessonResourceItem {
  id: string;
  title: string;
  kind: "pdf" | "audio" | "video";
  url: string;
}

const KIND: Record<
  LessonResourceItem["kind"],
  { key: TranslationKey; Icon: typeof FileText }
> = {
  pdf: { key: "studentCourseDetail.resourceKindPdf", Icon: FileText },
  audio: { key: "studentCourseDetail.resourceKindAudio", Icon: Headphones },
  video: { key: "studentCourseDetail.resourceKindVideo", Icon: CirclePlay },
};

const ROW =
  "flex items-center justify-between p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423] hover:border-[#D8D4C5] transition-colors group text-left w-full";

function scrollToPlayer() {
  document.getElementById("lesson-player")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function LessonResources({ items }: { items: LessonResourceItem[] }) {
  const { t } = useI18n();

  if (items.length === 0) {
    return (
      <p className="text-xs text-[#7E8575] dark:text-[#9DA494]">
        {t("studentClassroom.noResources")}
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {items.map((res) => {
        const { key, Icon } = KIND[res.kind];
        const body = (
          <>
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#EFECE2] dark:bg-[#283121] text-[#636C5C] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-semibold text-[#1B2117] dark:text-[#ECF0E7] block truncate">
                  {res.title}
                </span>
                <span className="text-[10px] text-[#7E8575] dark:text-[#9DA494] block">
                  {t(key)}
                </span>
              </div>
            </div>
            <span className="p-1.5 rounded-lg text-[#707669] group-hover:text-[#1B2117] group-hover:bg-[#EFECE0] transition-colors shrink-0">
              {res.kind === "video" ? (
                <CirclePlay className="w-3.5 h-3.5" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
            </span>
          </>
        );

        if (res.kind === "video") {
          return (
            <button
              key={res.id}
              type="button"
              onClick={scrollToPlayer}
              className={ROW}
              title={t("studentClassroom.playInPlayer")}
            >
              {body}
            </button>
          );
        }

        return (
          <a key={res.id} href={res.url} download className={ROW}>
            {body}
          </a>
        );
      })}
    </div>
  );
}
