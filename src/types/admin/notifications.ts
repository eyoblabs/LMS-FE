export type NotificationChannel = "EMAIL" | "SMS" | "PUSH" | "IN_APP";

export interface NotificationRecord {
  id: string;
  userEmail: string;
  title: string;
  body: string;
  channel: NotificationChannel;
  isRead: boolean;
  createdAt: string;
}

export interface EmailCampaign {
  id: string;
  subject: string;
  recipientGroup: "All Students" | "All Teachers" | "Gemgami Reviewers" | "Admitted Cohort";
  sentCount: number;
  openRate: number;
  status: "SENT" | "SCHEDULED" | "DRAFT";
  sentAt: string;
}

export interface SmsBroadcast {
  id: string;
  message: string;
  recipientCount: number;
  provider: "Ethio Telecom" | "Telebirr Gateway";
  status: "DELIVERED" | "QUEUED" | "FAILED";
  sentAt: string;
}

export interface PushBroadcast {
  id: string;
  title: string;
  body: string;
  targetAudience: string;
  clickRate: number;
  sentAt: string;
}

export interface NotificationStats {
  totalSent: number;
  emailDelivered: number;
  smsDelivered: number;
  pushDelivered: number;
  avgOpenRate: number;
}
