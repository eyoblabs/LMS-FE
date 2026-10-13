export type GemgamiLiveClassStatus =
  | "pending"
  | "approved"
  | "live"
  | "rejected"
  | "completed";

export type GemgamiLiveClassFilter =
  | "all"
  | "pending"
  | "live"
  | "upcoming"
  | "approved";

export interface GemgamiLiveClassItem {
  id: string;
  title: string;
  description: string;
  category: string;
  instructorName: string;
  instructorTitle: string;
  instructorAvatar: string | null;
  scheduledAt: string;
  durationMinutes: number;
  expectedStudents: number;
  status: GemgamiLiveClassStatus;
  roomName?: string;
  theologicalObjectives: string[];
  materialsUrl?: string | null;
  committeeNotes?: string | null;
  reviewedAt?: string | null;
  reviewedBy?: string | null;
}

export interface LiveClassesSummaryCounts {
  all: number;
  pending: number;
  live: number;
  upcoming: number;
  approved: number;
}

export interface LiveClassesResponse {
  results: GemgamiLiveClassItem[];
  total: number;
  counts: LiveClassesSummaryCounts;
}

export interface LiveClassDecisionPayload {
  action: "approve" | "reject";
  notes?: string;
}
