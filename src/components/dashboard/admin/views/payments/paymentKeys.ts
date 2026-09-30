import type { TranslationKey } from "@/i18n";
import type {
  GatewayConfig,
  InvoiceStatus,
  PaymentGatewayProvider,
  PaymentRecord,
  PaymentStatus,
  PayoutRecord,
  PayoutStatus,
  RefundStatus,
} from "@/types/admin/payments";

/** Fixed backend enums — map them, never compare or display translated text. */
export const PAYMENT_STATUS_KEY: Record<PaymentStatus, TranslationKey> = {
  COMPLETED: "adminStatus.completed",
  PENDING: "adminStatus.pending",
  FAILED: "adminStatus.failed",
  REFUNDED: "adminStatus.refunded",
};

export const PAYMENT_STATUS_FILTER_KEY: Record<PaymentStatus | "ALL", TranslationKey> = {
  ALL: "adminPayments.allStatuses",
  ...PAYMENT_STATUS_KEY,
};

export const PAYOUT_STATUS_KEY: Record<PayoutStatus, TranslationKey> = {
  PROCESSED: "adminPayments.payoutProcessed",
  PENDING: "adminStatus.pending",
  FAILED: "adminStatus.failed",
};

export const INVOICE_STATUS_KEY: Record<InvoiceStatus, TranslationKey> = {
  PAID: "adminStatus.paid",
  UNPAID: "adminStatus.unpaid",
  VOID: "adminPayments.invoiceVoid",
};

export const REFUND_STATUS_KEY: Record<RefundStatus, TranslationKey> = {
  APPROVED: "adminStatus.approved",
  PENDING: "adminStatus.pending",
  REJECTED: "adminStatus.rejected",
};

export const PAYMENT_PROVIDER_KEY: Record<PaymentGatewayProvider, TranslationKey> = {
  chapa: "adminPayments.providerChapa",
  telebirr: "adminPayments.providerTelebirr",
  cbe_birr: "adminPayments.providerCbeBirr",
};

export const PAYMENT_PROVIDER_FILTER_KEY: Record<PaymentGatewayProvider | "ALL", TranslationKey> = {
  ALL: "adminPayments.allGateways",
  ...PAYMENT_PROVIDER_KEY,
};

export const PAYMENT_PROVIDERS: PaymentGatewayProvider[] = ["chapa", "telebirr", "cbe_birr"];

export const GATEWAY_ICON_PATHS: Record<PaymentGatewayProvider, string> = {
  chapa: "/icons/Chapa%20Logo.svg",
  telebirr: "/icons/TeleBirr%20Logo.svg",
  cbe_birr: "/icons/CBE%20Birr%20Logo.svg",
};

export const GATEWAY_MODE_KEY: Record<GatewayConfig["mode"], TranslationKey> = {
  live: "adminStatus.live",
  test: "adminPayments.gatewayModeTest",
};

export const GATEWAY_WEBHOOK_KEY: Record<GatewayConfig["webhookStatus"], TranslationKey> = {
  healthy: "adminPayments.webhookHealthy",
  degraded: "adminStatus.degraded",
  inactive: "adminStatus.inactive",
};

export const PAYOUT_ROLE_KEY: Record<PayoutRecord["role"], TranslationKey> = {
  Teacher: "adminPayments.roleTeacher",
  Gemgami: "adminPayments.roleGemgami",
  "Content Creator": "adminPayments.roleContentCreator",
};

export const PAYMENT_PURPOSE_KEY: Record<PaymentRecord["purpose"], TranslationKey> = {
  course: "adminPayments.purposeCourse",
  subscription: "adminPayments.purposeSubscription",
  donation: "adminPayments.purposeDonation",
};
