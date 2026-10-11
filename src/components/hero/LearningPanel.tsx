"use client";

import { motion } from "framer-motion";
import { Play, Users } from "lucide-react";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface PanelProps {
  onExplore: () => void;
  shouldReduceMotion: boolean | null;
}

export function LearningPanel({ onExplore, shouldReduceMotion }: PanelProps) {
  const { t } = useI18n();
  return (
    <div className="flex h-full flex-col justify-between">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[#e2ded2] pb-3 dark:border-[#d9a441]/15">
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/logo.png"
            alt={t("landing.hero.logoAlt")}
            width={30}
            height={30}
            className="rounded-full bg-[#282906]"
          />
          <div>
            <p className="font-manrope text-[10px] font-bold uppercase tracking-[0.16em] text-[#77785e] dark:text-[#c5c3ab]">
              {t("landing.hero.panel.spaceLabel")}
            </p>
            <p className="font-bricolage text-[15px] font-bold text-[#292907] dark:text-[#f7f5ee]">
              {t("landing.hero.panel.greeting")}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-[#e7edd9] px-2.5 py-0.5 font-manrope text-[10px] font-bold text-[#59633e] dark:bg-[#30402C] dark:text-[#e5b85e]">
          {t("landing.hero.panel.onTrack")}
        </span>
      </div>

      {/* Main Content Area */}
      <div className="grid flex-1 gap-3 py-3 sm:grid-cols-[1.25fr_0.75fr]">
        <LessonProgressCard onExplore={onExplore} shouldReduceMotion={shouldReduceMotion} />
        <NextLiveCard />
      </div>

      {/* Community Footer */}
      <div className="flex items-center justify-between border-t border-[#e2ded2] pt-3 dark:border-[#d9a441]/15">
        <div className="flex -space-x-1.5" aria-label={t("landing.hero.panel.communityAria")}>
          {["/assets/image-3.png", "/assets/image-4.png", "/assets/image-5.png"].map((src, index) => (
            <img
              key={src}
              src={src}
              alt=""
              width={24}
              height={24}
              className={cn(
                "h-6 w-6 rounded-full border-2 border-[#fcfaf5] object-cover dark:border-[#1a1a06]",
                index === 0 && "z-30",
                index === 1 && "z-20",
                index === 2 && "z-10"
              )}
            />
          ))}
          <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#fcfaf5] bg-[#d9a441] font-manrope text-[8px] font-bold text-[#292907] dark:border-[#1a1a06]">
            +32
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-manrope text-[10px] font-semibold text-[#77785e] dark:text-[#c5c3ab]">
          <Users className="h-3.5 w-3.5 text-[#b48425] dark:text-[#e5b85e]" />
          {t("landing.hero.panel.communityLabel")}
        </span>
      </div>
    </div>
  );
}

function LessonProgressCard({
  onExplore,
  shouldReduceMotion,
}: {
  onExplore: () => void;
  shouldReduceMotion: boolean | null;
}) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col justify-between rounded-[18px] border border-[#e1ddd0] bg-[#fbf9f4] p-3.5 dark:border-[#d9a441]/15 dark:bg-[#222208]">
      <div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-manrope text-[9px] font-bold uppercase tracking-[0.14em] text-[#898a72] dark:text-[#a8a892]">
              {t("landing.hero.panel.continueLearning")}
            </p>
            <p className="mt-0.5 font-bricolage text-[17px] font-bold leading-tight text-[#292907] dark:text-[#f7f5ee]">
              {t("landing.hero.panel.courseName")}
            </p>
          </div>
          <button
            type="button"
            onClick={onExplore}
            aria-label={t("landing.hero.panel.continueAria")}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#282906] text-[#fcfaf5] transition-transform duration-300 hover:scale-105 dark:bg-[#D9A441] dark:text-[#1a1a06]"
          >
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
          </button>
        </div>
        <p className="mt-2 font-manrope text-[11px] text-[#77785e] dark:text-[#c5c3ab]">
          {t("landing.hero.panel.lessonName")}
        </p>
      </div>
      <div className="mt-3">
        <div
          className="h-2 overflow-hidden rounded-full bg-[#e4e1d8] dark:bg-[#333314]"
          aria-label={t("landing.hero.panel.progressAria")}
        >
          <motion.div
            className="h-full rounded-full bg-[#d9a441]"
            initial={{ width: shouldReduceMotion ? "68%" : "0%" }}
            animate={{ width: "68%" }}
            transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between font-manrope text-[10px] font-semibold text-[#77785e] dark:text-[#c5c3ab]">
          <span>{t("landing.hero.panel.lessonsRatio")}</span>
          <span className="font-bold text-[#a8751e] dark:text-[#e5b85e]">{t("landing.hero.panel.percentComplete")}</span>
        </div>
      </div>
    </div>
  );
}

function NextLiveCard() {
  const { t } = useI18n();
  return (
    <div className="flex flex-col justify-between rounded-[18px] border border-[#e1ddd0] bg-[#f5f1e7] p-3.5 dark:border-[#d9a441]/15 dark:bg-[#222208]">
      <div className="flex items-center justify-between">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e5d8b7] overflow-hidden">
          <img src="/icons/icons8-live-video-on.gif" alt={t("landing.hero.panel.liveBadge")} className="w-5 h-5 object-contain" />
        </div>
        <span className="rounded-md bg-[#d9a441]/15 px-2 py-0.5 font-manrope text-[9px] font-bold uppercase tracking-wider text-[#927021] dark:text-[#e5b85e] flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          {t("landing.hero.panel.liveBadge")}
        </span>
      </div>
      <div className="mt-3">
        <p className="font-manrope text-[9px] font-bold uppercase tracking-[0.11em] text-[#898a72] dark:text-[#a8a892]">{t("landing.hero.panel.nextLiveClass")}</p>
        <p className="mt-0.5 font-bricolage text-[13px] font-bold text-[#292907] dark:text-[#f7f5ee]">{t("landing.hero.panel.nextLiveTime")}</p>
        <p className="mt-0.5 font-manrope text-[10px] text-[#77785e] dark:text-[#c5c3ab]">{t("landing.hero.panel.nextLiveTeacher")}</p>
      </div>
    </div>
  );
}