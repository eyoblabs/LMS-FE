export interface AdminRevenuePoint {
  month: string;
  shortMonth: string;
  amount: number;
}

export interface AdminWorkflowItem {
  id: string;
  title: string;
  type: "urgent" | "review" | "success";
  createdAt?: string;
}

export interface AdminStorageInfo {
  usedBytes: number;
  usedFormatted: string;
  totalBytes: number | null;
  totalFormatted: string | null;
  remainingBytes: number | null;
  remainingFormatted: string | null;
  percentage: number | null;
  level: "ok" | "warning" | "critical" | "full";
  manageUrl: string | null;
  breakdown: Record<string, number>;
}

export interface AdminReferralSourceSummary {
  source: string;
  count: number;
  percentage: number;
}

export interface AdminReferralsSummary {
  totalTracked: number;
  sources: AdminReferralSourceSummary[];
}

export interface AdminAnalytics {
  totalRevenue: number;
  revenueDelta: number;
  totalUsers: number;
  usersDelta: number;
  totalCourses: number;
  newCoursesThisMonth: number;
  pendingApprovals: number;
  pendingDueToday: number;
  revenueByMonth: AdminRevenuePoint[];
  workflowQueue: AdminWorkflowItem[];
  storage: AdminStorageInfo;
  referrals?: AdminReferralsSummary;
}

export interface AdminHealthResponse {
  status: "ok" | "degraded";
  services: {
    database: string;
    cache: string;
  };
  latencyMs: number | null;
}