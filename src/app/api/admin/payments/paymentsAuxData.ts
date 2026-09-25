import { PayoutRecord, GatewayConfig, InvoiceRecord, RefundRecord } from "@/types/admin/payments";

export const initialPayouts: PayoutRecord[] = [
  { id: "po-101", recipientName: "Addisu kore", recipientEmail: "teacher@example.com", role: "Teacher", bankName: "Commercial Bank of Ethiopia", accountNumber: "1000293847291", amount: 4850.00, currency: "ETB", status: "PROCESSED", processedAt: "2026-09-24T14:30:00Z" },
  { id: "po-102", recipientName: "Merigeta Daniel", recipientEmail: "daniel.merigeta@gubaye.et", role: "Gemgami", bankName: "Awash Bank", accountNumber: "0132049281720", amount: 3200.00, currency: "ETB", status: "PROCESSED", processedAt: "2026-09-22T10:00:00Z" },
  { id: "po-103", recipientName: "Dr. Kesis Melaku", recipientEmail: "kesis.melaku@orthodox.et", role: "Content Creator", bankName: "Bank of Abyssinia", accountNumber: "5081928374", amount: 6500.00, currency: "ETB", status: "PENDING", processedAt: "2026-09-26T09:00:00Z" },
];

export const initialGateways: GatewayConfig[] = [
  { id: "gw-chapa", name: "Chapa Payment Gateway", provider: "chapa", supportedCurrencies: ["ETB", "USD"], isEnabled: true, mode: "live", webhookStatus: "healthy", lastSync: "2026-09-25T23:50:00Z" },
  { id: "gw-telebirr", name: "Telebirr SuperApp Pay", provider: "telebirr", supportedCurrencies: ["ETB"], isEnabled: true, mode: "live", webhookStatus: "healthy", lastSync: "2026-09-25T23:45:00Z" },
  { id: "gw-cbe", name: "CBE Birr & Mobile Banking", provider: "cbe_birr", supportedCurrencies: ["ETB"], isEnabled: true, mode: "live", webhookStatus: "healthy", lastSync: "2026-09-25T23:30:00Z" },
  { id: "gw-stripe", name: "Stripe International Cards", provider: "stripe", supportedCurrencies: ["USD", "EUR", "GBP"], isEnabled: true, mode: "live", webhookStatus: "healthy", lastSync: "2026-09-25T23:15:00Z" },
];

export const initialInvoices: InvoiceRecord[] = [
  { id: "inv-2026-001", invoiceNumber: "INV-GUB-0941", customerName: "Eyoba Gere", customerEmail: "eyobagere936@gmail.com", courseTitle: "Introduction to Python", amount: 99.99, currency: "ETB", status: "PAID", issuedAt: "2026-09-25T09:06:52Z", dueDate: "2026-09-25T09:06:52Z" },
  { id: "inv-2026-002", invoiceNumber: "INV-GUB-0942", customerName: "David martin", customerEmail: "eyobgeremew310@gmail.com", courseTitle: "Introduction to Python", amount: 99.99, currency: "ETB", status: "PAID", issuedAt: "2026-09-16T19:18:36Z", dueDate: "2026-09-16T19:18:36Z" },
  { id: "inv-2026-003", invoiceNumber: "INV-GUB-0943", customerName: "Shimelesdy sh", customerEmail: "mekdesshimeles33@gmail.com", courseTitle: "Introduction to Python", amount: 99.99, currency: "ETB", status: "PAID", issuedAt: "2026-09-18T08:32:12Z", dueDate: "2026-09-18T08:32:12Z" },
  { id: "inv-2026-004", invoiceNumber: "INV-GUB-0944", customerName: "Chapa Tester", customerEmail: "chapatest@gmail.com", courseTitle: "Foundations of Qene Composition", amount: 150.00, currency: "ETB", status: "PAID", issuedAt: "2026-07-01T11:03:59Z", dueDate: "2026-07-01T11:03:59Z" },
];

export const initialRefunds: RefundRecord[] = [
  { id: "ref-501", paymentId: "b8658615-4309-4091-be51-4f813e1a0fb0", customerName: "Chapa Tester", amount: 100.00, currency: "ETB", reason: "Accidental double registration on test checkout", status: "APPROVED", requestedAt: "2026-07-02T10:15:00Z" },
];
