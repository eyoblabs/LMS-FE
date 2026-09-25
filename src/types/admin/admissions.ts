export type ApplicationStatus = "PENDING" | "UNDER_REVIEW" | "APPROVED" | "REJECTED";
export type ExamStatus = "SCHEDULED" | "PASSED" | "FAILED" | "WAIVED";
export type InterviewStatus = "SCHEDULED" | "COMPLETED" | "CANCELLED" | "RECOMMENDED";
export type EnrollmentStatus = "ENROLLED" | "PENDING_PAYMENT" | "DEFERRED" | "WITHDRAWN";

export interface ApplicationDocument {
  id: string;
  type: "NATIONAL_ID" | "BAPTISM_CERTIFICATE" | "TRANSCRIPT" | "PHOTO" | "OTHER";
  originalName: string;
  url: string;
  sizeBytes: number;
  createdAt: string;
}

export interface EntranceExam {
  id: string;
  applicationId: string;
  candidateName: string;
  candidateEmail: string;
  examType: "Spiritual Life & Hermeneutics" | "Ge'ez Proficiency" | "Liturgical Chants" | "Orthodox Dogma";
  scheduledDate: string;
  score?: number;
  passingScore: number;
  status: ExamStatus;
  examinerName: string;
}

export interface AdmissionInterview {
  id: string;
  applicationId: string;
  candidateName: string;
  candidateEmail: string;
  programName: string;
  scheduledAt: string;
  interviewerName: string;
  interviewerTitle: string;
  rating?: number; // 1 to 5
  notes?: string;
  status: InterviewStatus;
}

export interface EnrollmentRecord {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  programName: string;
  cohortName: string;
  enrolledAt: string;
  status: EnrollmentStatus;
  tuitionStatus: "Paid" | "Scholarship" | "Pending" | "Installment";
}

export interface AdmissionApplication {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentPhone?: string;
  studentAvatar?: string | null;
  programId: string;
  programName: string;
  programAmharic?: string;
  status: ApplicationStatus;
  notes?: string;
  reviewedBy?: string | null;
  reviewedAt?: string | null;
  documents: ApplicationDocument[];
  entranceExam?: EntranceExam | null;
  interview?: AdmissionInterview | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdmissionsStats {
  totalApplications: number;
  pendingReview: number;
  underReview: number;
  approved: number;
  rejected: number;
  examsScheduled: number;
  interviewsCompleted: number;
  totalEnrolled: number;
}
