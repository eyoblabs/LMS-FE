"use client";

import React, { useMemo, useState } from "react";
import { Search, ChevronDown, HelpCircle, X, Sparkles } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { ADMIN_HELP_ARTICLES, AdminHelpArticle } from "./adminHelpData";
import { ADMIN_TOUR_EVENT } from "../onboarding/adminTourSteps";

interface AdminHelpCenterProps {
  open: boolean;
  onClose: () => void;
}

export function AdminHelpCenter({ open, onClose }: AdminHelpCenterProps) {
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>("user-management");

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ADMIN_HELP_ARTICLES;
    return ADMIN_HELP_ARTICLES.filter(
      (a) => a.title.toLowerCase().includes(q) || a.intro.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <Sheet open={open} onOpenChange={(val) => !val && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md bg-[#FAF9F5] dark:bg-[#151C12] border-l border-[#E8E6DC] dark:border-[#2A3624] p-0 flex flex-col font-manrope z-50"
      >
        {/* HEADER */}
        <div className="p-5 border-b border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#1A2216]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-[#EFF2E5] dark:bg-[#253220] text-[#40572D] dark:text-[#A3C982]">
                <HelpCircle className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-[#1E281C] dark:text-[#ECE9DD]">Super Admin Help Center</h2>
                <p className="text-[11px] text-[#7A8272] dark:text-[#A8AB9D]">Platform operations & guides</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-500 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#242C1E] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help topics..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FAF9F5] dark:bg-[#20291B] border border-[#E8E6DC] dark:border-[#2A3624] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#7B9860] text-[#1E281C] dark:text-white"
            />
          </div>
        </div>

        {/* ARTICLES LIST */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredArticles.length === 0 ? (
            <div className="py-8 text-center text-xs text-gray-500">No matching help topics found.</div>
          ) : (
            filteredArticles.map((article: AdminHelpArticle) => {
              const Icon = article.icon;
              const isExpanded = expandedId === article.id;
              return (
                <div key={article.id} className="bg-white dark:bg-[#1A2216] border border-[#E8E6DC] dark:border-[#2A3624] rounded-xl overflow-hidden shadow-xs">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : article.id)}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-[#FAF9F5] dark:hover:bg-[#20291B] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="p-1.5 rounded-lg bg-[#EFF2E5] dark:bg-[#253220] text-[#40572D] dark:text-[#A3C982] shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#1E281C] dark:text-[#ECE9DD] truncate">{article.title}</p>
                        <p className="text-[11px] text-[#7A8272] dark:text-[#A8AB9D] truncate mt-0.5">{article.intro}</p>
                      </div>
                    </div>
                    <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform shrink-0 ml-2 ${isExpanded ? "rotate-180" : ""}`} />
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 border-t border-[#F0EFEA] dark:border-[#2A3624]">
                      <ol className="space-y-2 mt-2">
                        {article.steps.map((step, idx) => (
                          <li key={idx} className="flex gap-2 text-xs text-[#303828] dark:text-[#D1D5DB]">
                            <span className="w-4 h-4 rounded-full bg-[#EFF2E5] dark:bg-[#253220] text-[#40572D] dark:text-[#A3C982] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                      {article.tips && (
                        <div className="mt-3 bg-[#FBF4E4] dark:bg-[#231E12] border border-[#EBDDBB] dark:border-[#3D3319] rounded-lg p-2.5">
                          {article.tips.map((tip, i) => (
                            <p key={i} className="text-[11px] text-[#6B5A20] dark:text-[#E6C875]">💡 {tip}</p>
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
        <div className="p-4 border-t border-[#E8E6DC] dark:border-[#2A3624] bg-white dark:bg-[#1A2216] space-y-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              window.dispatchEvent(new Event(ADMIN_TOUR_EVENT));
            }}
            className="w-full flex items-center justify-center gap-1.5 px-4 py-2 border border-[#D8D8CC] dark:border-[#2A3624] rounded-lg text-xs font-bold text-[#38452E] dark:text-[#D1D5DB] hover:bg-gray-50 dark:hover:bg-[#1F291B] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
            Replay Guided Tour
          </button>
          <p className="text-[11px] text-[#7A8272] dark:text-[#A8AB9D] text-center">
            Need support?{" "}
            <a href="mailto:supportgubaye@gmail.com" className="font-bold text-[#40572D] dark:text-[#A3C982] underline">
              supportgubaye@gmail.com
            </a>
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
