export type StudentView =
  | "dashboard"
  | "courses"
  | "assignments"
  | "quizzes"
  | "live-classes"
  | "grades"
  | "certificates"
  | "counseling"
  | "schedule"
  | "profile"
  | "settings";

export interface StudentCertificate {
  id: string;
  courseTitle: string;
  certificateNumber: string;
  issuedAt: string;
  pdfUrl?: string;
  qrCodeUrl?: string;
  verificationUrl: string;
}

export interface StudentNotification {
  id: string;
  title: string;
  description: string;
  type: "assignment" | "grade" | "live_class" | "announcement" | "fee";
  time: string;
  isRead: boolean;
}
