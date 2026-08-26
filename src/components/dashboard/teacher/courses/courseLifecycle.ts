/**
 * Single source of truth for the course publishing lifecycle.
 * Used by the builder stepper, course cards, preview page and legend,
 * so every surface agrees on stages, labels and colors.
 */

export type LifecycleStage =
  | "draft"
  | "submit"
  | "review"
  | "revision"
  | "approved"
  | "published";

export interface LifecycleStep {
  key: LifecycleStage;
  label: string;
}

export const LIFECYCLE_STAGES: LifecycleStep[] = [
  { key: "draft", label: "Draft" },
  { key: "submit", label: "Submit" },
  { key: "review", label: "Gemgami Review" },
  { key: "revision", label: "Revision" },
  { key: "approved", label: "Approved" },
  { key: "published", label: "Published" },
];

/** Map a FE/BE course status onto the pipeline stage it represents. */
export function stageFromCourseStatus(status?: string | null): LifecycleStage {
  switch (status) {
    case "Published":
      return "published";
    case "Under Review":
      return "review";
    case "Needs Revision":
      return "revision";
    case "Approved":
      return "approved";
    default:
      // Draft and anything unknown start at the beginning of the pipeline.
      return "draft";
  }
}

/** Shared status chip styling so badges look identical everywhere. */
export function statusChipClass(status?: string | null): string {
  switch (status) {
    case "Published":
      return "bg-[#E0ECD7] text-[#477337]";
    case "Under Review":
      return "bg-[#F6E9C6] text-[#916818]";
    case "Needs Revision":
      return "bg-[#FCE3CF] text-[#9A5016]";
    case "Approved":
      return "bg-[#EFF2E5] text-[#40572D]";
    default:
      return "bg-[#EBEAE4] text-[#6C6C64]";
  }
}
