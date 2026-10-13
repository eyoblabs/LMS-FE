export interface GemgamiThroughputPoint {
  date: string;
  approved: number;
  rejected: number;
  needsRevision: number;
}

export interface GemgamiCategoryStat {
  category: string;
  count: number;
  percentage: number;
  color: string;
}

export interface GemgamiAnalyticsData {
  turnaroundAverageHours: number;
  clearanceRatePercentage: number;
  totalSubmissionsReviewed: number;
  backlogAverageDays: number;
  throughput: GemgamiThroughputPoint[];
  categories: GemgamiCategoryStat[];
}

export type AuditActionType =
  | "approved"
  | "rejected"
  | "claimed"
  | "revision_requested"
  | "locked"
  | "flag_dismissed";

export interface AuditTrailItem {
  id: string;
  contentId: string;
  contentTitle: string;
  contentType: string;
  action: AuditActionType;
  reviewerName: string;
  reviewerRole: string;
  reviewerAvatar: string | null;
  timestamp: string;
  digitalSignature: string;
  notes?: string | null;
}

export interface AuditTrailResponse {
  results: AuditTrailItem[];
  total: number;
}
