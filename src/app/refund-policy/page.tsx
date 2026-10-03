import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
import Link from "next/link";
import { RefreshCw, CheckCircle2, AlertCircle, Church, Clock, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy | Gubaye Bet Orthodox LMS",
  description:
    "Learn about refund eligibility, cancellation conditions, and payment disclosures for courses and programs on the Gubaye Bet Orthodox learning platform.",
  keywords: [
    "Refund Policy",
    "Course Cancellation",
    "Gubaye Bet Refunds",
    "LMS payment terms",
    "Orthodox education fees",
  ],
};

export default function RefundPolicyPage() {
  const lastUpdated = "September 7, 2026";

  return (
    <main className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#292907] dark:bg-[#14180f] dark:text-[#ece9dd]">
      <Navbar />

      {/* Header Banner */}
      <section className="pt-32 pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#E8E6DC] bg-white/60 backdrop-blur-xs dark:border-[#2a3624] dark:bg-[#1e2318]/60">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF2E5] text-[#30402C] text-xs font-bold uppercase tracking-wider dark:bg-[#273523] dark:text-[#a8c99e]">
            <RefreshCw className="w-3.5 h-3.5 text-[#30402C] dark:text-[#a8c99e]" />
            Consumer Rights & Transparency
          </div>
          <h1 className="font-bricolage text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#292907] dark:text-[#ece9dd]">
            Refund & Cancellation Policy
          </h1>
          <p className="font-manrope text-base sm:text-lg text-[#55574F] max-w-2xl mx-auto dark:text-[#c9ccbb]">
            Clear, honest policies for course contributions, cancellations, and ecclesiastical fund allocations.
          </p>
          <p className="text-xs font-medium text-[#77796E] dark:text-[#a0a597]">Last Updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 space-y-12">
        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3 dark:bg-[#1e2318] dark:border-[#2a3624]">
            <div className="w-10 h-10 rounded-xl bg-[#EFF2E5] text-[#30402C] flex items-center justify-center dark:bg-[#273523] dark:text-[#a8c99e]">
              <Church className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold text-[#292907] dark:text-[#ece9dd]">Direct Church Support</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed dark:text-[#c9ccbb]">
              All course tuition fees flow directly to church educational administration accounts,
              supporting digital infrastructure and traditional clergy educators.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3 dark:bg-[#1e2318] dark:border-[#2a3624]">
            <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] text-[#856519] flex items-center justify-center dark:bg-[#38301a] dark:text-[#d9b96a]">
              <Clock className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold text-[#292907] dark:text-[#ece9dd]">7-Day Refund Window</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed dark:text-[#c9ccbb]">
              If a self-paced short course does not match your expectations, request a refund within 7
              calendar days provided less than 20% of content was accessed.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3 dark:bg-[#1e2318] dark:border-[#2a3624]">
            <div className="w-10 h-10 rounded-xl bg-[#EAF2F8] text-[#1B4D7E] flex items-center justify-center dark:bg-[#1e2e3d] dark:text-[#7bb3e8]">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold text-[#292907] dark:text-[#ece9dd]">Flexible Transfers</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed dark:text-[#c9ccbb]">
              Learners facing scheduling conflicts may transfer course tuition toward another course
              or cohort program within the same ecclesiastical calendar term.
            </p>
          </div>
        </div>

        {/* Detailed Provisions */}
        <article className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E6DC] shadow-xs space-y-10 font-manrope text-[15px] leading-relaxed text-[#40423A] dark:bg-[#1e2318] dark:border-[#2a3624] dark:text-[#c9ccbb]">
          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              1. Direct Church Payment Flow
            </h2>
            <p>
              In accordance with Ethiopian Orthodox Tewahedo Church canon and platform regulations,
              course fee transactions do not flow to individual teachers or software developers.
              All payments are deposited directly into designated church educational accounts to maintain:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>High-availability cloud hosting for theological video, chant audio, and manuscript scans.</li>
              <li>Honoraria for senior ecclesiastical instructors and traditional scholars (*Liqawunt*).</li>
              <li>Verification infrastructure for authentic graduation certificates.</li>
              <li>Scholarship assistance for students of traditional church schools (*Gubaye Betat*).</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              2. Refund Eligibility Criteria
            </h2>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-[#EFF2E5] border border-[#D6DCBF] dark:bg-[#202c1c] dark:border-[#33422d] flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#30402C] dark:text-[#a8c99e] shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm">
                  <p className="font-bold text-[#30402C] dark:text-[#a8c99e]">Eligible for Full Refund:</p>
                  <ul className="list-disc pl-4 space-y-1 text-[#40572D] dark:text-[#c2d9b8]">
                    <li>Request submitted within 7 calendar days from original purchase date.</li>
                    <li>Learner has watched/completed less than 20% of the total course syllabus.</li>
                    <li>Technical failure on our platform that prevented course access and could not be resolved within 48 hours.</li>
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FFF5F5] border border-[#FED7D7] dark:bg-[#331c1c] dark:border-[#522b2b] flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#C53030] dark:text-[#f08585] shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm">
                  <p className="font-bold text-[#C53030] dark:text-[#f08585]">Non-Refundable Circumstances:</p>
                  <ul className="list-disc pl-4 space-y-1 text-[#742A2A] dark:text-[#f5adad]">
                    <li>Course completion exceeding 20% or certificate already issued.</li>
                    <li>Long-term live cohort programs (e.g. Qene Bet or Zema Bet) after the second scheduled live class has convened.</li>
                    <li>Violation of the academic code of conduct or terms of service leading to account suspension.</li>
                    <li>Requests submitted after the 7-day window.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              3. Course Transfers & Deferrals
            </h2>
            <p>
              If personal, work, or health circumstances prevent you from completing an enrolled course,
              you may request a **deferral** or **credit transfer** to another course of equal value.
              Deferral requests should be submitted prior to the halfway point of the course duration.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              4. How to Request a Refund
            </h2>
            <p>To request a refund or enrollment cancellation:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                Send an email to{" "}
                <a href="mailto:supportgubaye@gmail.com" className="text-[#30402C] dark:text-[#d9a441] font-semibold underline">
                  supportgubaye@gmail.com
                </a>{" "}
                with the subject line: <code>Refund Request - [Course Name] - [Your Full Name]</code>.
              </li>
              <li>Include your registered email address, transaction reference (from Telebirr, CBE, or Bank transfer), and a brief reason for the cancellation.</li>
              <li>Our student finance committee will review your account progress and confirm eligibility within 2 business days.</li>
              <li>Approved refunds will be returned via the original payment method within 5 to 10 business days.</li>
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              5. Consumer Protection & Ethiopian Law
            </h2>
            <p>
              This policy complies with the Electronic Transactions Proclamation (Proclamation No. 1205/2020)
              and Ethiopian consumer protection standards governing digital transactions and educational service delivery.
            </p>
          </section>

          <section className="space-y-4 border-t border-[#E8E6DC] dark:border-[#2a3624] pt-8">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              6. Contact Support
            </h2>
            <p>If you have any questions regarding payments or refunds, please reach out to our team:</p>
            <div className="bg-[#FAF8F2] dark:bg-[#151c12] p-5 rounded-2xl space-y-2 border border-[#E8E6DC] dark:border-[#2a3624]">
              <p className="font-bold text-[#292907] dark:text-[#ece9dd]">Gubaye Bet Student Accounts Support</p>
              <p className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-[#30402C] dark:text-[#a8c99e]" />
                Debre Berhan & Addis Ababa, Ethiopia
              </p>
              <p className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-[#30402C] dark:text-[#a8c99e]" />
                Email:{" "}
                <a href="mailto:supportgubaye@gmail.com" className="text-[#30402C] dark:text-[#d9a441] font-semibold underline">
                  supportgubaye@gmail.com
                </a>
              </p>
              <p className="text-xs text-[#77796E] dark:text-[#a0a597]">
                See also our{" "}
                <Link href="/terms" className="underline font-medium text-[#30402C] dark:text-[#d9a441]">
                  Terms and Conditions
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="underline font-medium text-[#30402C] dark:text-[#d9a441]">
                  Privacy Policy
                </Link>.
              </p>
            </div>
          </section>
        </article>
      </div>

      <Footer />
    </main>
  );
}
