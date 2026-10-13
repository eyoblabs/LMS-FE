"use client";

import React from "react";
import { useGemgamiWorkflowStore } from "@/stores/gemgami/useGemgamiWorkflowStore";
import { WORKFLOW_COLUMNS } from "@/types/gemgami/workflow";
import { WorkflowKanbanColumn } from "./WorkflowKanbanColumn";
import { WorkflowKanbanSkeleton } from "./WorkflowKanbanSkeleton";

export function WorkflowKanbanBoard() {
  const { isLoading, getItemsByStage } = useGemgamiWorkflowStore();

  if (isLoading) {
    return <WorkflowKanbanSkeleton />;
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-thin">
      {WORKFLOW_COLUMNS.map((col) => {
        const stageItems = getItemsByStage(col.id);
        return (
          <WorkflowKanbanColumn
            key={col.id}
            column={col}
            items={stageItems}
          />
        );
      })}
    </div>
  );
}
