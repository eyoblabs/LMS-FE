"use client";

import React, { useEffect, useState, useMemo } from "react";
import { Search, RefreshCw, BookCheck, ShieldAlert, Award } from "lucide-react";
import { useTeacherModerationStore } from "@/stores/teacher";
import { ModerationItem } from "@/types/teacher";
import { GemgamiReviewQueueTable } from "./GemgamiReviewQueueTable";
import { GemgamiReviewModal } from "./GemgamiReviewModal";

export function GemgamiReviewerView() {
  const { queue, isLoading, fetchQueue, reviewItem } = useTeacherModerationStore();
  const [selectedItem, setSelectedItem] = useState<ModerationItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");

  useEffect(() => {
    fetchQueue();
  }, [fetchQueue]);

  const filteredItems = useMemo(() => {
    return queue.filter((item) => {
      const matchSearch =
        !search ||
        item.contentTypeName?.toLowerCase().includes(search.toLowerCase()) ||
        item.requesterName?.toLowerCase().includes(search.toLowerCase());

      if (!matchSearch) return false;
      if (statusFilter === "all") return true;
      if (statusFilter === "pending") return item.status !== "approved" && item.status !== "rejected";
      return item.status === statusFilter;
    });
  }, [queue, search, statusFilter]);

  const stats = useMemo(() => {
    const pending = queue.filter((i) => i.status !== "approved" && i.status !== "rejected").length;
    const approved = queue.filter((i) => i.status === "approved").length;
    const rejected = queue.filter((i) => i.status === "rejected").length;
    return { pending, approved, rejected, total: queue.length };
  }, [queue]);

  const handleOpenReview = (item: ModerationItem) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 font-manrope">
      {/* Top Banner / Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Pending Vetting", count: stats.pending, icon: BookCheck, color: "text-[#936417] bg-[#F6EEDF] dark:bg-[#342D1C] dark:text-[#E4BA65]" },
          { label: "Approved Doctrine", count: stats.approved, icon: Award, color: "text-[#2C5228] bg-[#EAF1E7] dark:bg-[#253520] dark:text-[#A9DEA5]" },
          { label: "Revision Requested", count: stats.rejected, icon: ShieldAlert, color: "text-amber-700 bg-amber-50 dark:bg-amber-950/30 dark:text-amber-300" },
        ].map((s) => (
          <div key={s.label} className="p-4 rounded-2xl bg-white dark:bg-[#1C2618] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs text-[#7A8272] dark:text-[#9DA694] font-medium">{s.label}</p>
              <h3 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD] mt-0.5">{s.count}</h3>
            </div>
            <div className={`p-2.5 rounded-xl ${s.color}`}>
              <s.icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#1C2618] border border-[#EBE8DC] dark:border-[#2C3826] shadow-xs">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search manuscripts, lessons, or submitting faculty..."
            className="w-full pl-9 pr-4 py-2 bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#30402C]"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-[#F6F5F0] dark:bg-[#222E1E] p-1 rounded-xl">
            {(["all", "pending", "approved", "rejected"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                  statusFilter === tab
                    ? "bg-white dark:bg-[#1C2618] text-[#1E281C] dark:text-[#ECE9DD] shadow-xs"
                    : "text-[#7A8272] hover:text-[#1E281C] dark:hover:text-[#ECE9DD]"
                }`}
              >
                {tab === "rejected" ? "Revisions" : tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => fetchQueue()}
            className="p-2 bg-white dark:bg-[#1C2618] border border-[#E0DED4] dark:border-[#2F3D28] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
            title="Refresh queue"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Queue Table */}
      <GemgamiReviewQueueTable items={filteredItems} isLoading={isLoading} onOpenReview={handleOpenReview} />

      {/* Modal */}
      <GemgamiReviewModal
        item={selectedItem}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onDecision={reviewItem}
      />
    </div>
  );
}
