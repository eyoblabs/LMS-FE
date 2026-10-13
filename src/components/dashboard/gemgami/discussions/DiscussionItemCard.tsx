"use client";

import React from "react";
import { DiscussionItem } from "@/types/gemgami/discussions";
import { useGemgamiDiscussionsStore } from "@/stores/gemgami/useGemgamiDiscussionsStore";
import { useI18n } from "@/i18n";
import Image from "next/image";
import {
  Lock,
  Unlock,
  Pin,
  ShieldAlert,
  MessageSquare,
  Eye,
  Trash2,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";

interface DiscussionItemCardProps {
  item: DiscussionItem;
}

export function DiscussionItemCard({ item }: DiscussionItemCardProps) {
  const { t } = useI18n();
  const openActionDialog = useGemgamiDiscussionsStore((s) => s.openActionDialog);

  const getStatusBadge = () => {
    switch (item.status) {
      case "flagged":
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50">{t("gemgamiDiscussions.statusReported")}</span>;
      case "locked":
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800/50">{t("gemgamiDiscussions.statusLocked")}</span>;
      case "under_review":
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800/50">{t("gemgamiDiscussions.tabUnderReview")}</span>;
      case "resolved":
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">{t("gemgamiDiscussions.statusResolved")}</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">{t("gemgamiDiscussions.statusNormal")}</span>;
    }
  };

  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-[#1A2318] border border-[#E8E6DC] dark:border-[#2A2F22] hover:border-[#D9A441]/40 transition-all shadow-xs space-y-3">
      {/* Top author & meta row */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5">
          {item.author.avatar ? (
            <Image
              src={item.author.avatar}
              alt={item.author.name}
              width={32}
              height={32}
              unoptimized
              className="w-8 h-8 rounded-full object-cover border border-[#E8E6DC] dark:border-[#2A2F22]"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-[#FAF9F5] dark:bg-[#202B1E] text-xs font-bold text-[#30402C] flex items-center justify-center border border-[#E8E6DC] dark:border-[#2A2F22]">
              {item.author.name.charAt(0)}
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#292907] dark:text-[#ECE9DD]">{item.author.name}</span>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-medium bg-[#FAF9F5] dark:bg-[#202B1E] text-[#77796E] dark:text-[#A8AB9D] border border-[#E8E6DC]/60 dark:border-[#2A2F22]">{item.author.role}</span>
            </div>
            <span className="text-[10px] text-[#77796E] dark:text-[#A8AB9D]">{new Date(item.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {item.isPinned && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#D9A441]/15 text-[#9E6E12] dark:text-[#EAC272] border border-[#D9A441]/30">
              <Pin className="w-2.5 h-2.5" /> Pinned
            </span>
          )}
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FAF9F5] dark:bg-[#202B1E] text-[#556B3A] dark:text-[#A8AB9D] border border-[#E8E6DC] dark:border-[#2A2F22]">{item.category}</span>
          {getStatusBadge()}
        </div>
      </div>

      {/* Title & snippet */}
      <div className="space-y-1">
        <h4 className="text-sm font-bold text-[#292907] dark:text-[#ECE9DD] hover:text-[#30402C] transition-colors">
          {item.title}
        </h4>
        <p className="text-xs text-[#77796E] dark:text-[#A8AB9D] line-clamp-2 leading-relaxed">
          {item.contentSnippet}
        </p>
      </div>

      {/* Flag alert bar if reported */}
      {item.reportCount > 0 && (
        <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between text-[11px] font-semibold text-amber-800 dark:text-amber-300">
              <span>{t("gemgamiDiscussions.reportsCount", { count: item.reportCount })}</span>
            </div>
            {item.flags[0]?.details && (
              <p className="text-[11px] text-amber-700 dark:text-amber-400 italic">
                &ldquo;{item.flags[0].details}&rdquo;
              </p>
            )}
          </div>
        </div>
      )}

      {/* Footer stats & committee action buttons */}
      <div className="flex items-center justify-between pt-2 border-t border-[#E8E6DC]/70 dark:border-[#2A2F22] flex-wrap gap-2">
        <div className="flex items-center gap-4 text-[11px] text-[#77796E] dark:text-[#A8AB9D]">
          <span className="flex items-center gap-1.5"><MessageSquare className="w-3 h-3" /> {t("gemgamiDiscussions.repliesCount", { count: item.replyCount })}</span>
          <span className="flex items-center gap-1.5"><Eye className="w-3 h-3" /> {item.viewCount}</span>
        </div>

        <div className="flex items-center gap-1.5">
          {item.status === "flagged" && (
            <button
              onClick={() => openActionDialog(item, "dismiss")}
              className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 transition-colors flex items-center gap-1"
            >
              <ShieldCheck className="w-3 h-3" /> {t("gemgamiDiscussions.actionDismiss")}
            </button>
          )}

          {item.status === "locked" ? (
            <button
              onClick={() => openActionDialog(item, "unlock")}
              className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 transition-colors flex items-center gap-1"
            >
              <Unlock className="w-3 h-3" /> {t("gemgamiDiscussions.actionUnlock")}
            </button>
          ) : (
            <button
              onClick={() => openActionDialog(item, "lock")}
              className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 hover:bg-amber-100 transition-colors flex items-center gap-1"
            >
              <Lock className="w-3 h-3" /> {t("gemgamiDiscussions.actionLock")}
            </button>
          )}

          <button
            onClick={() => openActionDialog(item, "resolve")}
            className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-[#FAF9F5] dark:bg-[#202B1E] text-[#30402C] dark:text-[#A8AB9D] hover:bg-black/5 transition-colors flex items-center gap-1 border border-[#E8E6DC] dark:border-[#2A2F22]"
          >
            <CheckCircle className="w-3 h-3" /> {t("gemgamiDiscussions.actionResolve")}
          </button>

          <button
            onClick={() => openActionDialog(item, "delete")}
            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
            title={t("gemgamiDiscussions.actionDelete")}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
