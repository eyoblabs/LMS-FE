import { TranslationKey } from "@/i18n";

export type WorkflowStage =
  | "pending"
  | "under_review"
  | "needs_revision"
  | "approved"
  | "rejected"
  | "scheduled"
  | "published";

export interface WorkflowCardItem {
  id: string;
  title: string;
  category: string;
  contentTypeName: string;
  status: WorkflowStage;
  requesterName: string;
  reviewerName: string | null;
  authorAvatar: string | null;
  createdAt: string;
  isUrgent: boolean;
}

export interface WorkflowColumnDef {
  id: WorkflowStage;
  titleKey: TranslationKey;
  dotColor: string;
  headerBadgeBg: string;
  headerBadgeText: string;
  columnClass: string;
}

export const WORKFLOW_COLUMNS: WorkflowColumnDef[] = [
  {
    id: "pending",
    titleKey: "gemgamiWorkflow.colPending",
    dotColor: "bg-[#E08736]",
    headerBadgeBg: "bg-[#E08736]",
    headerBadgeText: "text-white font-bold",
    columnClass: "bg-[#FAF8F2] dark:bg-[#1A2318] border-[#E8E6DC] dark:border-[#2A2F22]",
  },
  {
    id: "under_review",
    titleKey: "gemgamiWorkflow.colUnderReview",
    dotColor: "bg-[#2563EB]",
    headerBadgeBg: "bg-[#2563EB]",
    headerBadgeText: "text-white font-bold",
    columnClass: "bg-[#F4F7FC] dark:bg-[#151D28] border-[#DCE4F5] dark:border-[#222E40]",
  },
  {
    id: "needs_revision",
    titleKey: "gemgamiWorkflow.colNeedsRevision",
    dotColor: "bg-[#D97706]",
    headerBadgeBg: "bg-[#D97706]",
    headerBadgeText: "text-white font-bold",
    columnClass: "bg-[#FDF7F0] dark:bg-[#231C13] border-[#F5E2CC] dark:border-[#382B1C]",
  },
  {
    id: "approved",
    titleKey: "gemgamiWorkflow.colApproved",
    dotColor: "bg-[#16A34A]",
    headerBadgeBg: "bg-[#16A34A]",
    headerBadgeText: "text-white font-bold",
    columnClass: "bg-[#F2F9F2] dark:bg-[#142315] border-[#D4EBD4] dark:border-[#203822]",
  },
  {
    id: "rejected",
    titleKey: "gemgamiWorkflow.colRejected",
    dotColor: "bg-[#DC2626]",
    headerBadgeBg: "bg-[#DC2626]",
    headerBadgeText: "text-white font-bold",
    columnClass: "bg-[#FDF3F3] dark:bg-[#251515] border-[#F7D3D3] dark:border-[#3A1E1E]",
  },
  {
    id: "scheduled",
    titleKey: "gemgamiWorkflow.colScheduled",
    dotColor: "bg-[#7C3AED]",
    headerBadgeBg: "bg-[#7C3AED]",
    headerBadgeText: "text-white font-bold",
    columnClass: "bg-[#F7F4FD] dark:bg-[#1E1528] border-[#E6DCFA] dark:border-[#302040]",
  },
  {
    id: "published",
    titleKey: "gemgamiWorkflow.colPublished",
    dotColor: "bg-[#059669]",
    headerBadgeBg: "bg-[#059669]",
    headerBadgeText: "text-white font-bold",
    columnClass: "bg-[#F2FAF6] dark:bg-[#13231B] border-[#D2EFE0] dark:border-[#1E382A]",
  },
];
