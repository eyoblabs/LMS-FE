import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Lock, Eye, FileText, CheckCircle2, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Gubaye Bet Orthodox LMS",
  description:
    "Learn how Gubaye Bet collects, protects, and responsibly handles your personal and academic data in accordance with privacy laws and church standards.",
  keywords: [
    "Orthodox LMS Privacy Policy",
    "Gubaye Bet Privacy",
    "Data Protection",
    "LMS data security",
    "EOTC digital learning",
  ],
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "September 7, 2026";

  return (
    <main className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#292907] dark:bg-[#14180f] dark:text-[#ece9dd]">
      <Navbar />

      {/* Header Banner */}
      <section className="pt-32 pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#E8E6DC] bg-white/60 backdrop-blur-xs dark:border-[#2a3624] dark:bg-[#1e2318]/60">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF2E5] text-[#30402C] text-xs font-bold uppercase tracking-wider dark:bg-[#273523] dark:text-[#a8c99e]">
            <Shield className="w-3.5 h-3.5 text-[#30402C] dark:text-[#a8c99e]" />
            Data Protection & Privacy
          </div>
          <h1 className="font-bricolage text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#292907] dark:text-[#ece9dd]">
            Privacy Policy
          </h1>
          <p className="font-manrope text-base sm:text-lg text-[#55574F] max-w-2xl mx-auto dark:text-[#c9ccbb]">
            Your trust is sacred. We are dedicated to safeguarding your personal information,
            academic records, and spiritual learning journey.
          </p>
          <p className="text-xs font-medium text-[#77796E] dark:text-[#a0a597]">Last Updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 space-y-12">
        {/* Core Principles Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3 dark:bg-[#1e2318] dark:border-[#2a3624]">
            <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] text-[#856519] flex items-center justify-center dark:bg-[#38301a] dark:text-[#d9b96a]">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold text-[#292907] dark:text-[#ece9dd]">Data Minimization</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed dark:text-[#c9ccbb]">
              We strictly collect only the essential information needed to provide authentic
              education and verifiable church certification.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3 dark:bg-[#1e2318] dark:border-[#2a3624]">
            <div className="w-10 h-10 rounded-xl bg-[#EFF2E5] text-[#30402C] flex items-center justify-center dark:bg-[#273523] dark:text-[#a8c99e]">
              <Eye className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold text-[#292907] dark:text-[#ece9dd]">Zero Ad Tracking</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed dark:text-[#c9ccbb]">
              We never sell your data, display commercial banner advertisements, or share your profile
              with external data brokers.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3 dark:bg-[#1e2318] dark:border-[#2a3624]">
            <div className="w-10 h-10 rounded-xl bg-[#EAF2F8] text-[#1B4D7E] flex items-center justify-center dark:bg-[#1e2e3d] dark:text-[#7bb3e8]">
              <FileText className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold text-[#292907] dark:text-[#ece9dd]">Learner Rights</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed dark:text-[#c9ccbb]">
              You retain the full right to access, inspect, export, or request deletion of your
              personal learning data at any time.
            </p>
          </div>
        </div>

        {/* Detailed Sections */}
        <article className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E6DC] shadow-xs space-y-10 font-manrope text-[15px] leading-relaxed text-[#40423A] dark:bg-[#1e2318] dark:border-[#2a3624] dark:text-[#c9ccbb]">
          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd] flex items-center gap-2">
              1. Information We Collect
            </h2>
            <p>
              When you interact with the Gubaye Bet Learning Management System, we process only the
              data necessary to deliver educational services:
            </p>
            <ul className="space-y-2 list-none pl-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#30402C] dark:text-[#a8c99e] mt-1 shrink-0" />
                <span>
                  <strong>Account Identification:</strong> Full name, email address, optional phone
                  number (for SMS verification), and securely hashed authentication credentials.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#30402C] dark:text-[#a8c99e] mt-1 shrink-0" />
                <span>
                  <strong>Academic & Assessment Records:</strong> Enrolled courses, quiz results,
                  assignment submissions, recorded audio feedback (for liturgical chant/Zema and
                  Qene), progress status, and generated certificates.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#30402C] dark:text-[#a8c99e] mt-1 shrink-0" />
                <span>
                  <strong>Technical & Security Metadata:</strong> Essential session cookies, IP
                  address, and device browser type strictly for authenticated session management and
                  threat mitigation.
                </span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              2. How We Use Your Data
            </h2>
            <p>Your data is processed exclusively for legitimate educational purposes:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Enrolling you in courses, cohorts, and live ecclesiastical classrooms.</li>
              <li>Enabling instructors and committee evaluators (*Gemgami*) to review coursework.</li>
              <li>Issuing digitally verifiable certificates of completion.</li>
              <li>Sending important notifications regarding class schedules, deadlines, or service updates.</li>
              <li>Maintaining system security and preventing unauthorized access.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              3. Data Minimization & Third-Party Service Providers
            </h2>
            <p>
              We adhere strictly to the principle of data minimization. We do not integrate third-party
              trackers, advertising networks, or social pixels. We only connect with vetted
              infrastructure partners necessary for operational delivery:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-[#E8E6DC] dark:border-[#2a3624] rounded-xl overflow-hidden text-sm">
                <thead className="bg-[#FAF8F2] dark:bg-[#151c12] font-bricolage text-[#292907] dark:text-[#ece9dd]">
                  <tr>
                    <th className="p-3 border-b border-[#E8E6DC] dark:border-[#2a3624]">Provider</th>
                    <th className="p-3 border-b border-[#E8E6DC] dark:border-[#2a3624]">Role</th>
                    <th className="p-3 border-b border-[#E8E6DC] dark:border-[#2a3624]">Data Shared</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E6DC] dark:divide-[#2a3624]">
                  <tr>
                    <td className="p-3 font-semibold">Google OAuth</td>
                    <td className="p-3">Optional federated login</td>
                    <td className="p-3">Name, verified email, profile photo (if chosen)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">Cloudflare R2</td>
                    <td className="p-3">Secure cloud storage</td>
                    <td className="p-3">Course video streams, audio recordings, certificate PDFs</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">LiveKit</td>
                    <td className="p-3">Live virtual classroom streaming</td>
                    <td className="p-3">Ephemeral classroom token, real-time media streams</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              4. Cookies & Tracking Technologies
            </h2>
            <p>
              Gubaye Bet uses strictly essential cookies for user authentication and session security.
              Embedded instructional videos utilize YouTube’s Privacy-Enhanced Mode (<code>youtube-nocookie.com</code>),
              ensuring no tracking cookies are placed until you choose to interact. For a detailed breakdown
              of all active cookies and your management options, please review our{" "}
              <Link href="/cookies" className="text-[#30402C] dark:text-[#d9a441] font-bold underline hover:text-[#40572D] dark:hover:text-[#e5b85e]">
                Cookies Policy
              </Link>.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              5. Data Security & Storage
            </h2>
            <p>
              All communication between your browser and our servers is secured with TLS 1.3 encryption.
              Passwords are salted and hashed using industry-standard algorithms (Argon2 / PBKDF2).
              Course manuscripts, lecture audio, and student submissions are stored in isolated, access-controlled
              storage repositories with automated backup procedures.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              6. Your Legal Rights & Data Portability
            </h2>
            <p>
              Under applicable laws, including the Ethiopian Electronic Transactions Proclamation
              (Proclamation No. 1205/2020) and international standards applicable to our diaspora learners,
              you have the right to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Request an export copy of all personal and coursework data stored in your profile.</li>
              <li>Request correction of inaccurate or incomplete information.</li>
              <li>Request account closure and permanent erasure of non-statutory records.</li>
              <li>Withdraw consent at any time where processing is based on consent.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              7. Children & Youth Privacy
            </h2>
            <p>
              Our introductory Sunday School and catechism courses may be studied by youth learners.
              Accounts for learners under 16 years of age must be created with the guidance and consent
              of a parent, guardian, or parish youth coordinator. We do not market commercial offerings to minors.
            </p>
          </section>

          <section className="space-y-4 border-t border-[#E8E6DC] dark:border-[#2a3624] pt-8">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              8. Contact Our Privacy Officer
            </h2>
            <p>
              For privacy inquiries, rights requests, or questions regarding our data governance, please reach out to us:
            </p>
            <div className="bg-[#FAF8F2] dark:bg-[#151c12] p-5 rounded-2xl space-y-2 border border-[#E8E6DC] dark:border-[#2a3624]">
              <p className="font-bold text-[#292907] dark:text-[#ece9dd]">Gubaye Bet EOTC Digital Education Platform</p>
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
            </div>
          </section>
        </article>
      </div>

      <Footer />
    </main>
  );
}
