"use client";

import React, { useState } from "react";
import { X, CheckCircle, AlertTriangle, ShieldCheck } from "lucide-react";
import { ModerationItem } from "@/types/teacher";

interface GemgamiReviewModalProps {
  item: ModerationItem | null;
  isOpen: boolean;
  onClose: () => void;
  onDecision: (id: string, decision: "approved" | "rejected", notes: string) => Promise<boolean>;
}

export function GemgamiReviewModal({ item, isOpen, onClose, onDecision }: GemgamiReviewModalProps) {
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checklist, setChecklist] = useState({
    theology: true,
    canonicity: true,
    manuscripts: true,
  });

  if (!isOpen || !item) return null;

  const handleAction = async (status: "approved" | "rejected") => {
    setIsSubmitting(true);
    const ok = await onDecision(item.id, status, notes);
    setIsSubmitting(false);
    if (ok) {
      setNotes("");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs font-manrope">
      <div className="bg-white dark:bg-[#1C2618] border border-[#E8E6DC] dark:border-[#2D3A26] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-5 border-b border-[#EBE8DC] dark:border-[#2C3826]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#EAF1E7] dark:bg-[#253520] text-[#2C5228] dark:text-[#A9DEA5]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
                Theological Evaluation
              </h3>
              <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">Item #{item.id.slice(0, 8)}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="p-3 rounded-xl bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28]">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#936417] dark:text-[#E4BA65]">
              {item.contentType || "Course Material"}
            </span>
            <h4 className="text-sm font-bold text-[#1E281C] dark:text-[#ECE9DD] mt-0.5">
              {item.contentTypeName || `Submission ID: ${item.objectId || item.id}`}
            </h4>
            <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-1">
              Submitted by: <b className="text-[#1E281C] dark:text-[#ECE9DD]">{item.requesterName || "Faculty Instructor"}</b>
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
              Theological Criteria Verification
            </label>
            <div className="space-y-1.5 text-xs text-[#292907] dark:text-[#ECE9DD]">
              {[
                { key: "theology" as const, label: "Doctrinal Orthodoxy & Church Tradition Verified" },
                { key: "canonicity" as const, label: "Scriptural & Patristic Citations Accurate" },
                { key: "manuscripts" as const, label: "Audio & Manuscripts Quality Conforming" },
              ].map((c) => (
                <label key={c.key} className="flex items-center gap-2 cursor-pointer p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5">
                  <input
                    type="checkbox"
                    checked={checklist[c.key]}
                    onChange={(e) => setChecklist({ ...checklist, [c.key]: e.target.checked })}
                    className="accent-[#30402C] rounded w-3.5 h-3.5 cursor-pointer"
                  />
                  <span>{c.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
              Committee Review Notes & Guidance *
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Detail observations, requested corrections, or formal endorsement notes..."
              className="w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C]"
            />
          </div>
        </div>

        <div className="flex items-center justify-between p-4 border-t border-[#EBE8DC] dark:border-[#2C3826] bg-[#FAF9F5] dark:bg-[#182114]">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => handleAction("rejected")}
            className="px-3.5 py-2 border border-[#E0DED4] dark:border-[#2F3D28] text-[#A63232] dark:text-[#E87373] hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Request Revision
          </button>
          <button
            type="button"
            disabled={isSubmitting || !checklist.theology}
            onClick={() => handleAction("approved")}
            className="px-4 py-2 bg-[#30402C] hover:bg-[#3D5238] disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {isSubmitting ? "Endorsing..." : "Approve Doctrine"}
          </button>
        </div>
      </div>
    </div>
  );
}
