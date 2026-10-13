"use client";

import React from "react";
import Image from "next/image";
import { GemgamiLiveClassItem } from "@/types/gemgami/liveClasses";
import { useGemgamiLiveClassesStore } from "@/stores/gemgami/useGemgamiLiveClassesStore";
import { useI18n } from "@/i18n";
import {
  Calendar,
  Clock,
  Users,
  Video,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Radio,
} from "lucide-react";

interface LiveClassCardProps {
  item: GemgamiLiveClassItem;
}

export function LiveClassCard({ item }: LiveClassCardProps) {
  const { t } = useI18n();
  const openDecisionModal = useGemgamiLiveClassesStore((s) => s.openDecisionModal);
  const openDetailsModal = useGemgamiLiveClassesStore((s) => s.openDetailsModal);

  const getStatusBadge = () => {
    switch (item.status) {
      case "live":
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800/50">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
            <Radio className="w-3 h-3" />
            {t("gemgamiLiveClasses.statusLive")}
          </span>
        );
      case "pending":
        return (
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50">
            {t("gemgamiLiveClasses.statusPending")}
          </span>
        );
      case "approved":
        return (
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
            {t("gemgamiLiveClasses.statusApproved")}
          </span>
        );
      case "rejected":
        return (
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800/50">
            {t("gemgamiLiveClasses.statusRejected")}
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
            {t("gemgamiLiveClasses.statusCompleted")}
          </span>
        );
    }
  };

  return (
    <div className="p-5 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] hover:border-[#D9A441]/40 transition-all shadow-xs space-y-4">
      {/* Top row: category & status */}
      <div className="flex items-center justify-between gap-3">
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#FAF9F5] dark:bg-[#202B1E] text-[#556B3A] dark:text-[#A8AB9D] border border-[#E8E6DC] dark:border-[#2A2F22]">
          {item.category}
        </span>
        {getStatusBadge()}
      </div>

      {/* Title & description */}
      <div className="space-y-1.5">
        <h3 className="text-base font-bold text-[#292907] dark:text-[#ECE9DD] leading-snug">
          {item.title}
        </h3>
        <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] line-clamp-2 leading-relaxed">
          {item.description}
        </p>
      </div>

      {/* Instructor info */}
      <div className="flex items-center gap-2.5 pt-1">
        {item.instructorAvatar ? (
          <Image
            src={item.instructorAvatar}
            alt={item.instructorName}
            width={36}
            height={36}
            unoptimized
            className="w-9 h-9 rounded-full object-cover border border-[#E8E6DC] dark:border-[#2A2F22]"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-[#FAF9F5] dark:bg-[#202B1E] text-xs font-bold text-[#30402C] flex items-center justify-center border border-[#E8E6DC] dark:border-[#2A2F22]">
            {item.instructorName.charAt(0)}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD] truncate">
            {item.instructorName}
          </p>
          <p className="text-[11px] text-[#77796E] dark:text-[#A8AB9D] truncate">
            {item.instructorTitle}
          </p>
        </div>
      </div>

      {/* Meta info bar */}
      <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] text-[11px] text-[#77796E] dark:text-[#A8AB9D] border border-[#E8E6DC]/70 dark:border-[#2A2F22]">
        <span className="flex items-center gap-1.5 font-medium">
          <Calendar className="w-3.5 h-3.5 text-[#30402C] dark:text-[#D9A441]" />
          {new Date(item.scheduledAt).toLocaleString(undefined, {
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
        <span className="flex items-center gap-1.5 font-medium">
          <Clock className="w-3.5 h-3.5" />
          {item.durationMinutes}m
        </span>
        <span className="flex items-center gap-1.5 font-medium">
          <Users className="w-3.5 h-3.5" />
          {item.expectedStudents}
        </span>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-between pt-2 border-t border-[#E8E6DC]/70 dark:border-[#2A2F22] gap-2 flex-wrap">
        <button
          onClick={() => openDetailsModal(item)}
          className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-[#FAF9F5] dark:bg-[#202B1E] text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 transition-colors flex items-center gap-1.5 border border-[#E8E6DC] dark:border-[#2A2F22]"
        >
          <FileText className="w-3.5 h-3.5 text-[#77796E]" />
          {t("gemgamiLiveClasses.actionInspect")}
        </button>

        <div className="flex items-center gap-1.5">
          {item.status === "live" && (
            <button
              onClick={() => openDetailsModal(item)}
              className="px-3 py-1.5 text-xs font-bold rounded-xl bg-red-600 hover:bg-red-700 text-white flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Video className="w-3.5 h-3.5" />
              {t("gemgamiLiveClasses.actionObserve")}
            </button>
          )}

          {item.status === "pending" && (
            <>
              <button
                onClick={() => openDecisionModal(item, "reject")}
                className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 hover:bg-amber-100 transition-colors flex items-center gap-1 border border-amber-200/80 dark:border-amber-900/40"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                {t("gemgamiLiveClasses.actionReject")}
              </button>
              <button
                onClick={() => openDecisionModal(item, "approve")}
                className="px-3 py-1.5 text-xs font-bold rounded-xl bg-[#30402C] hover:bg-[#40572D] text-white flex items-center gap-1 transition-colors shadow-xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t("gemgamiLiveClasses.actionApprove")}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
