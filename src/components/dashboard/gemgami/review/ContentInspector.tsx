"use client";

import React from "react";
import { FileText, ScrollText, Video, Layers, Check, ExternalLink } from "lucide-react";
import { useGemgamiReviewStore, ReviewTabKey } from "@/stores/gemgami/useGemgamiReviewStore";
import { AssistedMaterialUploader } from "./AssistedMaterialUploader";
import { AssistedCurriculumBuilder } from "./AssistedCurriculumBuilder";
import { useI18n, TranslationKey } from "@/i18n";
import { cn } from "@/lib/utils";

interface TabItem {
  id: ReviewTabKey;
  labelKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
}

const TABS: TabItem[] = [
  { id: "overview", labelKey: "gemgamiReview.tabOverview", icon: FileText },
  { id: "manuscript", labelKey: "gemgamiReview.tabManuscript", icon: ScrollText },
  { id: "media", labelKey: "gemgamiReview.tabMedia", icon: Video },
  { id: "curriculum", labelKey: "gemgamiReview.tabCurriculum", icon: Layers },
];

export function ContentInspector() {
  const { t } = useI18n();
  const { item, activeTab, setActiveTab } = useGemgamiReviewStore();

  if (!item) return null;

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xs space-y-5">
      {/* Tab Navigation */}
      <div className="flex items-center gap-2 border-b border-[#F2EFE8] dark:border-[#252E20] pb-3 overflow-x-auto scrollbar-thin">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0",
                isActive
                  ? "bg-[#30402C] text-white shadow-2xs"
                  : "text-[#77796E] dark:text-[#A8AB9D] hover:bg-[#FAF9F3] dark:hover:bg-[#20271B]"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t(tab.labelKey)}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview & Objectives */}
      {activeTab === "overview" && (
        <div className="space-y-4 text-xs">
          <div>
            <h4 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] uppercase tracking-wider mb-2">
              Syllabus Summary
            </h4>
            <p className="text-sm leading-relaxed text-[#55574F] dark:text-[#B7BAAA]">
              {item.description}
            </p>
          </div>

          <div className="pt-2 border-t border-[#F2EFE8] dark:border-[#252E20]">
            <h4 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] uppercase tracking-wider mb-2">
              Learning Objectives
            </h4>
            <ul className="space-y-2">
              {item.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#55574F] dark:text-[#B7BAAA]">
                  <Check className="w-3.5 h-3.5 text-[#30402C] dark:text-[#7CC472] shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tab 2: Manuscripts & Texts */}
      {activeTab === "manuscript" && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#FAF9F3] dark:bg-[#161E14] border border-[#E8E6DC] dark:border-[#2A3323] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ScrollText className="w-5 h-5 text-[#8C6D1F] dark:text-[#D9A441]" />
              <div>
                <p className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD]">
                  {item.title} — Manuscript Scan
                </p>
                <p className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
                  High-resolution Ge&apos;ez archival folio
                </p>
              </div>
            </div>

            {item.manuscriptUrl ? (
              <a
                href={item.manuscriptUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#30402C] text-white text-xs font-semibold hover:bg-[#253222] transition-colors"
              >
                <span>{t("gemgamiReview.viewManuscriptFull")}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ) : (
              <span className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
                Attached to course syllabus
              </span>
            )}
          </div>

          {/* Assisted Ingestion */}
          {item.objectId && (
            <AssistedMaterialUploader courseId={item.objectId} />
          )}
        </div>
      )}

      {/* Tab 3: Media & Recordings */}
      {activeTab === "media" && (
        <div className="space-y-4">
          <div className="p-6 rounded-xl bg-[#FAF9F3] dark:bg-[#161E14] border border-[#E8E6DC] dark:border-[#2A3323] text-center space-y-2">
            <Video className="w-8 h-8 text-[#30402C] dark:text-[#D9A441] mx-auto" />
            <h4 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD]">
              {t("gemgamiReview.mediaPlayerTitle")}
            </h4>
            <p className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
              {item.mediaUrl
                ? "Adaptive stream ready for theological inspection"
                : t("gemgamiReview.noMediaFound")}
            </p>
          </div>
        </div>
      )}

      {/* Tab 4: Curriculum Structure */}
      {activeTab === "curriculum" && (
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] uppercase tracking-wider">
            Modules & Lessons Breakdown
          </h4>
          <div className="space-y-2">
            {item.curriculumModules.map((mod, idx) => (
              <div
                key={mod.id || idx}
                className="p-3.5 rounded-xl border border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1D251A] flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-[#FAF9F3] dark:bg-[#283222] text-[#30402C] dark:text-[#D9A441] text-[10px] font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD]">
                    {mod.title}
                  </span>
                </div>
                <span className="text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
                  {mod.lessonsCount} lessons
                </span>
              </div>
            ))}
          </div>

          {/* Assisted Lesson Structuring */}
          {item.objectId && (
            <AssistedCurriculumBuilder courseId={item.objectId} />
          )}
        </div>
      )}
    </div>
  );
}
