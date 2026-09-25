export type ReportType = "students" | "teachers" | "gemgami" | "finance" | "platform" | "learning-analytics";

export interface StudentReportItem {
  studentId: string;
  name: string;
  email: string;
  coursesEnrolled: number;
  completedLessons: number;
  averageQuizScore: number;
  lastActive: string;
  completionRate: number;
}

export interface TeacherReportItem {
  teacherId: string;
  name: string;
  email: string;
  coursesAuthored: number;
  totalStudents: number;
  averageRating: number;
  pendingReviews: number;
  approvedRate: number;
}

export interface GemgamiReportItem {
  reviewerId: string;
  name: string;
  email: string;
  reviewsCompleted: number;
  avgTurnaroundHours: number;
  acceptanceRate: number;
  activeQueue: number;
}

export interface FinanceReportItem {
  period: string;
  grossRevenue: number;
  gatewayFees: number;
  netPayouts: number;
  refundsIssued: number;
  retainedEarnings: number;
}

export interface PlatformHealthMetric {
  uptimePercentage: number;
  activeConcurrentUsers: number;
  apiLatencyMs: number;
  storageUsedGb: number;
  databaseConnections: number;
}
