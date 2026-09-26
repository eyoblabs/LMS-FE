export type WorkflowStage =
  | "teacher-submission"
  | "gemgami-assignment"
  | "approval"
  | "publication"
  | "student-notification";

export interface WorkflowItem {
  id: string;
  courseTitle: string;
  courseCode: string;
  category: string;
  teacherName: string;
  teacherEmail: string;
  submittedAt: string;
  currentStage: WorkflowStage;
  assignedGemgamiId?: string;
  assignedGemgamiName?: string;
  status: "Draft" | "Pending Review" | "Under Review" | "Revisions Requested" | "Approved" | "Published";
  estimatedCompletion: string;
  revisionsCount: number;
  theologicalDomain: "Patristics" | "Ge'ez Language" | "Liturgical Chant" | "Biblical Exegesis" | "Canon Law";
  reviewNotes?: string;
}

export interface GemgamiWorkloadItem {
  id: string;
  reviewerName: string;
  title: string;
  specialization: string;
  activeReviews: number;
  completedReviews: number;
  averageTurnaroundDays: number;
  status: "Available" | "Busy" | "On Leave";
}

export interface WorkflowNotificationLog {
  id: string;
  courseTitle: string;
  audience: "Enrolled Students" | "All Students" | "Faculty";
  channel: "Email" | "Push Notification" | "SMS";
  sentAt: string;
  recipientsCount: number;
  status: "Sent" | "Queued" | "Delivered";
}
