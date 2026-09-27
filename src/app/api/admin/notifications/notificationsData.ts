import { NotificationRecord, NotificationStats } from "@/types/admin/notifications";

export const notificationsDb: NotificationRecord[] = [
  { id: "0ec2cf39-da95-4f7e-a41e-f1d4b379161e", userEmail: "forcursorcod1e@gmail.com", title: "Admission Approved!", body: "Congratulations, your application to the LMS has been approved! You can now enroll in courses.", channel: "IN_APP", isRead: false, createdAt: "2026-09-25T23:17:19Z" },
  { id: "765eb378-4578-44a5-b292-b890777aa28c", userEmail: "eyobgeremew103@gmail.com", title: "Admission Approved!", body: "Congratulations, your application to the LMS has been approved! You can now enroll in courses.", channel: "IN_APP", isRead: false, createdAt: "2026-09-25T23:17:15Z" },
  { id: "fbc9cc1d-62c4-4e22-97d3-fb230a6c973f", userEmail: "eyobgeremew61@gmail.com", title: "Admission Update", body: "Your admission application has been reviewed and unfortunately rejected at this time.", channel: "IN_APP", isRead: false, createdAt: "2026-09-25T23:17:10Z" },
  { id: "1d434166-667f-473f-a0c5-c8572b9e7020", userEmail: "eyobgeremew310@gmail.com", title: "Admission Approved!", body: "Congratulations, your application to the LMS has been approved! You can now enroll in courses.", channel: "IN_APP", isRead: false, createdAt: "2026-09-25T23:17:06Z" },
  { id: "af61c1b3-a497-402d-88a8-3390b0795596", userEmail: "forcursorcode@gmail.com", title: "Account Reactivated", body: "Your account has been reactivated by an administrator.", channel: "EMAIL", isRead: false, createdAt: "2026-09-24T09:25:16Z" },
  { id: "78708666-9388-4563-8dd6-ab040fcc0cf2", userEmail: "forcursorcode@gmail.com", title: "Account Suspended", body: "Your Gubaye account has been suspended by an administrator. Please contact support.", channel: "EMAIL", isRead: false, createdAt: "2026-09-24T08:49:37Z" },
  { id: "c5c5870c-3eee-4c3d-802c-08dcd1f76f18", userEmail: "forcursorcod1e@gmail.com", title: "Account Suspended", body: "Your Gubaye account has been suspended by an administrator. Please contact support.", channel: "EMAIL", isRead: false, createdAt: "2026-09-24T08:46:38Z" },
  { id: "68bd2a88-5ca9-451b-bcbc-7ad306e36dc3", userEmail: "eyobgeremew618@gmail.com", title: "AI access updated", body: "Your AI access has been revoked. AI chat remains available.", channel: "IN_APP", isRead: true, createdAt: "2026-09-15T14:44:01Z" },
  { id: "e6916ca6-e4a4-4162-a30f-dd57f012cfb6", userEmail: "eyobgeremew618@gmail.com", title: "AI access updated", body: "Your advanced AI features (documents, blueprints, co-pilot) are now available.", channel: "IN_APP", isRead: true, createdAt: "2026-09-15T14:43:31Z" },
  { id: "7bf0b35c-da93-42f0-94ae-72941d9b1341", userEmail: "eyobgeremew618@gmail.com", title: "Teacher account approved", body: "Your teacher account is now approved. You can access your dashboard and teaching tools.", channel: "IN_APP", isRead: true, createdAt: "2026-09-15T14:40:25Z" },
  { id: "899636de-52f7-41b9-9264-7ec9bcd7f922", userEmail: "testteacher@glmdle.com", title: "Real-time test", body: "Hello testteacher@glmdle.com — WebSocket notifications confirmed working!", channel: "PUSH", isRead: false, createdAt: "2026-08-23T15:51:55Z" },
  { id: "d735f576-ac21-4d9b-8d49-fbca07ee222e", userEmail: "newuser@example.com", title: "Certificate Earned!", body: "Congratulations! You have successfully completed Introduction to Python and earned a certificate.", channel: "SMS", isRead: false, createdAt: "2026-08-22T13:26:38Z" },
];

export function computeNotificationStats(): NotificationStats {
  return {
    totalSent: notificationsDb.length,
    emailDelivered: notificationsDb.filter((n) => n.channel === "EMAIL").length + 48,
    smsDelivered: notificationsDb.filter((n) => n.channel === "SMS").length + 32,
    pushDelivered: notificationsDb.filter((n) => n.channel === "PUSH" || n.channel === "IN_APP").length + 94,
    avgOpenRate: 78.4,
  };
}
