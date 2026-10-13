"use client";

import React from "react";
import { WorkflowCardItem, WorkflowColumnDef } from "@/types/gemgami/workflow";
import { WorkflowKanbanCard } from "./WorkflowKanbanCard";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

interface WorkflowKanbanColumnProps {
  column: WorkflowColumnDef;
  items: WorkflowCardItem[];
}

export function WorkflowKanbanColumn({ column, items }: WorkflowKanbanColumnProps) {
  const { t } = useI18n();

  return (
    <div
      className={cn(
        "w-[300px] min-w-[280px] shrink-0 rounded-2xl border p-3 flex flex-col max-h-[calc(100vh-220px)] shadow-xs transition-colors",
        column.columnClass
      )}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#E8E6DC] dark:border-[#2A2F22] shrink-0">
        <div className="flex items-center gap-2">
          <span className={cn("w-2 h-2 rounded-full", column.dotColor)} />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#292907] dark:text-[#ECE9DD]">
            {t(column.titleKey)}
          </h3>
        </div>

        <span
          className={cn(
            "px-2 py-0.5 rounded-full text-[10px] font-bold min-w-5 text-center",
            column.headerBadgeBg,
            column.headerBadgeText
          )}
        >
          {items.length}
        </span>
      </div>

      {/* Cards Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
        {items.length === 0 ? (
          <div className="py-8 text-center text-[11px] text-[#77796E] dark:text-[#A8AB9D] italic">
            {t("gemgamiWorkflow.emptyColumn")}
          </div>
        ) : (
          items.map((item) => (
            <WorkflowKanbanCard
              key={item.id}
              item={item}
              dotColor={column.dotColor}
            />
          ))
        )}
      </div>
    </div>
  );
}
