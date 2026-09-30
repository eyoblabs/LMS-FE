import { PaymentRecord, PaymentStats } from "@/types/admin/payments";

export const paymentsDb: PaymentRecord[] = [
  { id: "ffbe5709-c812-496e-af07-3577d3ac7ba3", student: "Eyoba Gere (Student)", studentEmail: "eyobagere936@gmail.com", course: "Introduction to Python", purpose: "course", provider: "chapa", providerReference: "course_ab7b44534f0e4354a0f2afdea4452b0c", amount: 99.99, currency: "ETB", status: "COMPLETED", createdAt: "2026-09-25T09:06:52Z" },
  { id: "65e169c9-492d-41d4-9a16-94604bc9b785", student: "Addisu kore (Teacher)", studentEmail: "teacher@example.com", course: "Introduction to Python", purpose: "course", provider: "chapa", providerReference: "course_9b1aad954a304e1ca3db5cb3a8196ea5", amount: 99.99, currency: "ETB", status: "FAILED", createdAt: "2026-09-20T09:24:00Z" },
  { id: "afdfdcc6-464e-43db-a594-c72b3e7196da", student: "Shimelesdy sh (Student)", studentEmail: "mekdesshimeles33@gmail.com", course: "Introduction to Python", purpose: "course", provider: "chapa", providerReference: "course_66abc3da7b6b4a04af52b0e8e8eb334e", amount: 99.99, currency: "ETB", status: "COMPLETED", createdAt: "2026-09-18T08:32:12Z" },
  { id: "f57cc816-10da-49a8-a00c-f0467761ace7", student: "David martin (Student)", studentEmail: "eyobgeremew310@gmail.com", course: "Introduction to Python", purpose: "course", provider: "chapa", providerReference: "course_ab489a09c9bc4849a38c9c5b81340b5f", amount: 99.99, currency: "ETB", status: "COMPLETED", createdAt: "2026-09-16T19:18:36Z" },
  { id: "39eae1e4-3e43-4b68-847b-4e463b228d79", student: "David martin (Student)", studentEmail: "eyobgeremew310@gmail.com", course: "Introduction to Python", purpose: "course", provider: "chapa", providerReference: "course_3c2c88bc3a6a46de876867135137e5c7", amount: 99.99, currency: "ETB", status: "COMPLETED", createdAt: "2026-09-16T19:11:08Z" },
  { id: "0e5af1ca-9297-4ddd-bca8-7521e6bcc3d0", student: "David martin (Student)", studentEmail: "eyobgeremew310@gmail.com", course: "Introduction to Python", purpose: "course", provider: "chapa", providerReference: "course_c568408070ea4e48ba5d47e23c84f3ae", amount: 99.99, currency: "ETB", status: "FAILED", createdAt: "2026-09-16T07:15:58Z" },
  { id: "cd92be40-4fa7-4269-90e4-db1da87d50b6", student: "David martin (Student)", studentEmail: "eyobgeremew310@gmail.com", course: "Introduction to Python", purpose: "course", provider: "chapa", providerReference: "course_984256cae95847029584927f3f2a8a59", amount: 99.99, currency: "ETB", status: "FAILED", createdAt: "2026-09-16T07:12:31Z" },
  { id: "a96bc360-4d83-4522-a2fb-4817ad021e2e", student: "David martin (Student)", studentEmail: "eyobgeremew310@gmail.com", course: "Introduction to Python", purpose: "course", provider: "chapa", providerReference: "course_1b7970a269124369b88b249fe59176b4", amount: 99.99, currency: "ETB", status: "COMPLETED", createdAt: "2026-09-15T22:40:47Z" },
  { id: "eac59a95-e6b4-4773-84d4-7cbf94b5d2e3", student: "David martin (Student)", studentEmail: "eyobgeremew310@gmail.com", course: "Introduction to Python", purpose: "course", provider: "chapa", providerReference: "course_bd4b2178383a47ec8744a0619b9c490f", amount: 99.99, currency: "ETB", status: "PENDING", createdAt: "2026-09-15T22:30:49Z" },
  { id: "d4654d52-a691-4d08-b18a-1f6510cb287a", student: "Anonymous Donor", studentEmail: "anonymous@gubaye.et", course: "Orthodox Hermeneutics Fund", purpose: "donation", provider: "telebirr", providerReference: "telebirr_tracecheck_ca120372b425", amount: 250.00, currency: "ETB", status: "COMPLETED", createdAt: "2026-09-15T22:14:21Z" },
  { id: "bb9ffdca-2cf7-4f1b-839c-ff974728d2f9", student: "David martin (Student)", studentEmail: "eyobgeremew310@gmail.com", course: "Introduction to Python", purpose: "course", provider: "chapa", providerReference: "course_0c6f0d16bba14ed2b3cf4ad8f842c430", amount: 99.99, currency: "ETB", status: "PENDING", createdAt: "2026-09-15T22:04:04Z" },
  { id: "3b13d27b-a065-4817-94fd-29f705f28969", student: "Chapa Tester (Student)", studentEmail: "chapatest@gmail.com", course: "Foundations of Qene Composition", purpose: "course", provider: "cbe_birr", providerReference: "cbe_14b5a5fa9dcd4da1856982d7fc001ad9", amount: 150.00, currency: "ETB", status: "COMPLETED", createdAt: "2026-07-01T11:03:59Z" },
  { id: "0f4763ce-b6b5-417b-96b8-d14bfa41350e", student: "Chapa Tester (Student)", studentEmail: "chapatest@gmail.com", course: "Liturgical Chants & Digua", purpose: "subscription", provider: "chapa", providerReference: "course_5c3e454447ef4cb88f13428fc600ab26", amount: 120.00, currency: "ETB", status: "PENDING", createdAt: "2026-07-01T09:42:02Z" },
  { id: "4b97dfdc-b047-4be3-ac4d-82b884f0dcdc", student: "Chapa Tester (Student)", studentEmail: "chapatest@example.com", course: "Classical Ge'ez Morphology", purpose: "course", provider: "cbe_birr", providerReference: "cbe_3MtwBwLkdIwHu7ix28a30b1c", amount: 1250.00, currency: "ETB", status: "COMPLETED", createdAt: "2026-07-01T09:40:40Z" },
  { id: "2a663415-7077-4188-8464-bac9a21b40af", student: "Chapa Tester (Student)", studentEmail: "chapatest@example.com", course: "Chapa Test Course", purpose: "course", provider: "chapa", providerReference: "course_e960848f48d2462a91ef456f178f00bc", amount: 100.00, currency: "ETB", status: "PENDING", createdAt: "2026-07-01T09:40:12Z" },
  { id: "b8658615-4309-4091-be51-4f813e1a0fb0", student: "Chapa Tester (Student)", studentEmail: "chapatest@example.com", course: "Chapa Test Course", purpose: "course", provider: "chapa", providerReference: "course_8baf8a85cb564029a84650843171a24d", amount: 100.00, currency: "ETB", status: "REFUNDED", createdAt: "2026-07-01T09:39:28Z" },
  { id: "9ef8d96a-750e-4baf-bd31-852b2b197c56", student: "Chapa Tester (Student)", studentEmail: "chapatest@example.com", course: "Chapa Test Course", purpose: "course", provider: "chapa", providerReference: "course_d391fac7bf0c49c5861b8756f1045a38", amount: 100.00, currency: "ETB", status: "PENDING", createdAt: "2026-07-01T09:38:33Z" },
  { id: "33479fc3-fa3f-464c-b9a0-d2a556e89253", student: "Chapa Tester (Student)", studentEmail: "chapatest@example.com", course: "Chapa Test Course", purpose: "course", provider: "chapa", providerReference: "course_8a4444a1ba6c4e68a7678642a12916b1", amount: 100.00, currency: "ETB", status: "PENDING", createdAt: "2026-07-01T09:38:10Z" },
];

export function computePaymentStats(): PaymentStats {
  const completed = paymentsDb.filter((p) => p.status === "COMPLETED");
  const total = completed.reduce((acc, curr) => acc + (curr.currency === "ETB" ? curr.amount : curr.amount * 125), 0);
  return {
    totalRevenue: Math.round(total),
    monthlyVolume: Math.round(total * 0.42),
    successfulTransactions: completed.length,
    pendingCount: paymentsDb.filter((p) => p.status === "PENDING").length,
    failedCount: paymentsDb.filter((p) => p.status === "FAILED").length,
    activeGateways: 4,
  };
}
