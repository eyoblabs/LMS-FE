import { EmailCampaign, SmsBroadcast, PushBroadcast } from "@/types/admin/notifications";

export const initialEmailCampaigns: EmailCampaign[] = [
  { id: "cmp-01", subject: "Welcome to 2026-Fall Classical Studies Cohort", recipientGroup: "Admitted Cohort", sentCount: 12, openRate: 91.6, status: "SENT", sentAt: "2026-09-24T10:00:00Z" },
  { id: "cmp-02", subject: "Faculty Curriculum Review & Syllabus Deadlines", recipientGroup: "All Teachers", sentCount: 4, openRate: 100.0, status: "SENT", sentAt: "2026-09-20T08:30:00Z" },
  { id: "cmp-03", subject: "Platform Maintenance & Cloud Storage Migration", recipientGroup: "All Students", sentCount: 25, openRate: 76.0, status: "SENT", sentAt: "2026-09-18T14:15:00Z" },
];

export const initialSmsBroadcasts: SmsBroadcast[] = [
  { id: "sms-01", message: "Gubaye LMS: Your entrance examination is scheduled for tomorrow at 09:00 AM.", recipientCount: 8, provider: "Ethio Telecom", status: "DELIVERED", sentAt: "2026-09-25T16:00:00Z" },
  { id: "sms-02", message: "Gubaye LMS: Tuition payment receipt confirmed. Welcome to your classical course!", recipientCount: 14, provider: "Telebirr Gateway", status: "DELIVERED", sentAt: "2026-09-22T11:45:00Z" },
];

export const initialPushBroadcasts: PushBroadcast[] = [
  { id: "psh-01", title: "Live Virtual Gubae Class Starting", body: "Abba Gebremariam is now streaming Liturgical Digua Chants.", targetAudience: "Enrolled Zema Students", clickRate: 84.2, sentAt: "2026-09-25T18:00:00Z" },
  { id: "psh-02", title: "New Patristic Manuscript Uploaded", body: "Commentary on the Pauline Epistles is now available in your library.", targetAudience: "All Students", clickRate: 68.5, sentAt: "2026-09-23T12:00:00Z" },
];
