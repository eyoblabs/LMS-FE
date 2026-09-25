export type PaymentStatus = "COMPLETED" | "PENDING" | "FAILED" | "REFUNDED";
export type PayoutStatus = "PROCESSED" | "PENDING" | "FAILED";
export type InvoiceStatus = "PAID" | "UNPAID" | "VOID";
export type RefundStatus = "APPROVED" | "PENDING" | "REJECTED";
export type PaymentGatewayProvider = "chapa" | "telebirr" | "cbe_birr" | "stripe";

export interface PaymentRecord {
  id: string;
  student: string;
  studentEmail: string;
  course: string;
  purpose: "course" | "subscription" | "donation";
  provider: PaymentGatewayProvider;
  providerReference: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  createdAt: string;
}

export interface PayoutRecord {
  id: string;
  recipientName: string;
  recipientEmail: string;
  role: "Teacher" | "Gemgami" | "Content Creator";
  bankName: string;
  accountNumber: string;
  amount: number;
  currency: string;
  status: PayoutStatus;
  processedAt: string;
}

export interface GatewayConfig {
  id: string;
  name: string;
  provider: PaymentGatewayProvider;
  supportedCurrencies: string[];
  isEnabled: boolean;
  mode: "live" | "test";
  webhookStatus: "healthy" | "degraded" | "inactive";
  lastSync: string;
}

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  customerName: string;
  customerEmail: string;
  courseTitle: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  issuedAt: string;
  dueDate: string;
}

export interface RefundRecord {
  id: string;
  paymentId: string;
  customerName: string;
  amount: number;
  currency: string;
  reason: string;
  status: RefundStatus;
  requestedAt: string;
}

export interface PaymentStats {
  totalRevenue: number;
  monthlyVolume: number;
  successfulTransactions: number;
  pendingCount: number;
  failedCount: number;
  activeGateways: number;
}
