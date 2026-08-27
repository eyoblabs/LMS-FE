"use client";

import React, { useMemo, useState } from "react";
import { Search, ChevronDown, BookOpen, Video, ClipboardList, Radio, MessagesSquare, Wallet, FileText, CalendarRange } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useI18n } from "@/i18n";

interface HelpArticle {
  id: string;
  title: string;
  icon: React.ReactNode;
  intro: string;
  steps: string[];
  tips?: string[];
}

interface TeacherHelpCenterProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Searchable, LinkedIn/Notion-style help center docked to the right.
 * Static, curated content — fast, offline-safe, zero backend calls.
 */
export function TeacherHelpCenter({ open, onClose }: TeacherHelpCenterProps) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>("create-course");

  const ARTICLES = useMemo<HelpArticle[]>(() => [
    {
      id: "course-statuses",
      title: t("help.course-statuses.title"),
      icon: <BookOpen className="w-4 h-4" />,
      intro: t("help.course-statuses.intro"),
      steps: [
        t("help.course-statuses.step.1"),
        t("help.course-statuses.step.2"),
        t("help.course-statuses.step.3"),
        t("help.course-statuses.step.4"),
        t("help.course-statuses.step.5"),
      ],
      tips: [t("help.course-statuses.tip.1"), t("help.course-statuses.tip.2")],
    },
    {
      id: "create-course",
      title: t("help.create-course.title"),
      icon: <BookOpen className="w-4 h-4" />,
      intro: t("help.create-course.intro"),
      steps: [
        t("help.create-course.step.1"),
        t("help.create-course.step.2"),
        t("help.create-course.step.3"),
        t("help.create-course.step.4"),
        t("help.create-course.step.5"),
        t("help.create-course.step.6"),
      ],
      tips: [t("help.create-course.tip.1"), t("help.create-course.tip.2")],
    },
    {
      id: "upload-video",
      title: t("help.upload-video.title"),
      icon: <Video className="w-4 h-4" />,
      intro: t("help.upload-video.intro"),
      steps: [
        t("help.upload-video.step.1"),
        t("help.upload-video.step.2"),
        t("help.upload-video.step.3"),
        t("help.upload-video.step.4"),
        t("help.upload-video.step.5"),
      ],
      tips: [
        t("help.upload-video.tip.1"),
        t("help.upload-video.tip.2"),
        t("help.upload-video.tip.3"),
      ],
    },
    {
      id: "quizzes",
      title: t("help.quizzes.title"),
      icon: <ClipboardList className="w-4 h-4" />,
      intro: t("help.quizzes.intro"),
      steps: [
        t("help.quizzes.step.1"),
        t("help.quizzes.step.2"),
        t("help.quizzes.step.3"),
        t("help.quizzes.step.4"),
        t("help.quizzes.step.5"),
        t("help.quizzes.step.6"),
      ],
      tips: [t("help.quizzes.tip.1"), t("help.quizzes.tip.2")],
    },
    {
      id: "grading",
      title: t("help.grading.title"),
      icon: <FileText className="w-4 h-4" />,
      intro: t("help.grading.intro"),
      steps: [
        t("help.grading.step.1"),
        t("help.grading.step.2"),
        t("help.grading.step.3"),
        t("help.grading.step.4"),
      ],
      tips: [t("help.grading.tip.1")],
    },
    {
      id: "live-classes",
      title: t("help.live-classes.title"),
      icon: <Radio className="w-4 h-4" />,
      intro: t("help.live-classes.intro"),
      steps: [
        t("help.live-classes.step.1"),
        t("help.live-classes.step.2"),
        t("help.live-classes.step.3"),
        t("help.live-classes.step.4"),
      ],
      tips: [t("help.live-classes.tip.1")],
    },
    {
      id: "forums",
      title: t("help.forums.title"),
      icon: <MessagesSquare className="w-4 h-4" />,
      intro: t("help.forums.intro"),
      steps: [
        t("help.forums.step.1"),
        t("help.forums.step.2"),
        t("help.forums.step.3"),
        t("help.forums.step.4"),
        t("help.forums.step.5"),
      ],
    },
    {
      id: "fees",
      title: t("help.fees.title"),
      icon: <Wallet className="w-4 h-4" />,
      intro: t("help.fees.intro"),
      steps: [
        t("help.fees.step.1"),
        t("help.fees.step.2"),
        t("help.fees.step.3"),
      ],
    },
    {
      id: "cohorts",
      title: t("help.cohorts.title"),
      icon: <CalendarRange className="w-4 h-4" />,
      intro: t("help.cohorts.intro"),
      steps: [
        t("help.cohorts.step.1"),
        t("help.cohorts.step.2"),
        t("help.cohorts.step.3"),
        t("help.cohorts.step.4"),
      ],
      tips: [t("help.cohorts.tip.1")],
    },
  ], [t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ARTICLES;
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.intro.toLowerCase().includes(q) ||
        a.steps.some((s) => s.toLowerCase().includes(q))
    );
  }, [query, ARTICLES]);

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="w-full gap-0 bg-white dark:bg-[#151C12] p-0 sm:max-w-md flex flex-col border-l border-[#E8E6DC] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0]">
        {/* HEADER */}
        <header className="px-5 pt-5 pb-3 border-b border-[#E8E6DC] dark:border-[#2A3624] shrink-0 pr-14 bg-white dark:bg-[#151C12]">
          <h2 className="font-bricolage text-base font-bold text-[#292907] dark:text-[#F8F7F0]">{t("help.title")}</h2>
          <p className="font-manrope text-xs text-[#77796E] dark:text-[#9CA3AF] mt-0.5">
            {t("help.subtitle")}
          </p>
          <div className="relative mt-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A397] dark:text-[#6B7280]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("help.searchPlaceholder")}
              className="w-full pl-9 pr-3 py-2 border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl font-manrope text-xs bg-white dark:bg-[#1C2418] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
            />
          </div>
        </header>

        {/* ARTICLE LIST */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 bg-[#FAFAF6] dark:bg-[#11160F]">
          {filtered.length === 0 ? (
            <p className="text-center font-manrope text-xs text-[#77796E] dark:text-[#9CA3AF] py-10">
              {t("help.noArticlesMatch", { query })}
            </p>
          ) : (
            filtered.map((article) => {
              const expanded = expandedId === article.id;
              return (
                <div
                  key={article.id}
                  className="bg-white dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? null : article.id)}
                    aria-expanded={expanded}
                    className="w-full flex items-center gap-3 px-3.5 py-3 text-left hover:bg-[#FAFBF5] dark:hover:bg-[#1F291B] transition-colors cursor-pointer"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF2E5] dark:bg-[#253220] text-[#40572D] dark:text-[#A3C982]">
                      {article.icon}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-manrope text-xs font-bold text-[#292907] dark:text-[#F8F7F0] truncate">
                        {article.title}
                      </span>
                      <span className="block font-manrope text-[11px] text-[#77796E] dark:text-[#9CA3AF] truncate">
                        {article.intro}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#A1A397] dark:text-[#6B7280] transition-transform shrink-0 ${expanded ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {expanded && (
                    <div className="px-4 pb-4 pt-1 border-t border-[#EFEEE7] dark:border-[#253220]">
                      <ol className="space-y-2 mt-2">
                        {article.steps.map((step, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF2E5] dark:bg-[#253220] font-manrope text-[10px] font-bold text-[#40572D] dark:text-[#A3C982] mt-0.5">
                              {i + 1}
                            </span>
                            <span className="font-manrope text-xs leading-relaxed text-[#38452E] dark:text-[#D1D5DB]">
                              {step}
                            </span>
                          </li>
                        ))}
                      </ol>
                      {article.tips && (
                        <div className="mt-3 bg-[#FBF4E4] dark:bg-[#231E12] border border-[#EBDDBB] dark:border-[#3D3319] rounded-lg p-2.5">
                          {article.tips.map((tip, i) => (
                            <p key={i} className="font-manrope text-[11px] leading-relaxed text-[#6B5A20] dark:text-[#E6C875]">
                              💡 {tip}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* FOOTER */}
        <footer className="shrink-0 border-t border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#151C12] px-5 py-3 space-y-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              window.dispatchEvent(new Event("gubaye:start-tour"));
            }}
            className="w-full flex items-center justify-center gap-1.5 px-4 py-2 border border-[#D8D8CC] dark:border-[#2A3624] rounded-lg font-manrope text-xs font-bold text-[#38452E] dark:text-[#D1D5DB] hover:bg-gray-50 dark:hover:bg-[#1F291B] transition-colors cursor-pointer"
          >
            {t("help.replayTour")}
          </button>
          <p className="font-manrope text-[11px] text-[#77796E] dark:text-[#9CA3AF] text-center">
            {t("help.footerHelpText")}
            <span className="font-bold text-[#40572D] dark:text-[#A3C982]"> supportgubaye@gmail.com</span>.
          </p>
        </footer>
      </SheetContent>
    </Sheet>
  );
}
