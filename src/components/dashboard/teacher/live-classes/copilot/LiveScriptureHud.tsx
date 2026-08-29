"use client";

import React from "react";
import { BookOpen, X, ShieldCheck } from "lucide-react";
import { ScripturePopup, PatristicSource } from "@/stores/teacher/useTeacherAiCopilotStore";

interface LiveScriptureHudProps {
  popups: ScripturePopup[];
  patristic: PatristicSource[];
  onDismiss: (index: number) => void;
}

export function LiveScriptureHud({ popups, patristic, onDismiss }: LiveScriptureHudProps) {
  return (
    <div className="space-y-3">
      {popups.length > 0 && (
        <div className="space-y-2">
          <span className="text-[10px] font-bold text-[#66705B] uppercase tracking-wider flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-[#57743F]" /> Live Scripture Citations ({popups.length})
          </span>
          {popups.map((p, i) => (
            <div key={i} className="p-2.5 bg-white rounded-xl border border-[#DCE4D0] shadow-xs relative group text-xs">
              <button
                type="button"
                onClick={() => onDismiss(i)}
                className="absolute top-1.5 right-1.5 text-[#A1A397] hover:text-red-600 p-0.5 opacity-0 group-hover:opacity-100 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
              <span className="text-[10px] font-bold text-[#30402C] bg-[#F4F6ED] px-1.5 py-0.5 rounded">{p.reference}</span>
              <p className="mt-1 italic text-[#292907]">&ldquo;{p.text}&rdquo;</p>
              {p.relevance && <p className="text-[10px] text-[#556B3A] mt-1 pt-1 border-t border-[#F0EFEA]">💡 {p.relevance}</p>}
            </div>
          ))}
        </div>
      )}

      {patristic.length > 0 && (
        <div className="space-y-2">
          <span className="text-[10px] font-bold text-[#66705B] uppercase tracking-wider flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#9E6E16]" /> Patristic Sources
          </span>
          {patristic.map((s, i) => (
            <div key={i} className="p-2.5 bg-[#FFFDF9] rounded-xl border border-[#EADBBD] text-xs">
              <div className="flex justify-between font-bold text-[#9E6E16] text-[11px]">
                <span>{s.fatherName}</span>
                <span className="text-[10px] text-[#77796E] font-normal">{s.book}</span>
              </div>
              <p className="mt-1 text-[#38452E] italic">&ldquo;{s.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
