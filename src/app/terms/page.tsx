import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Scale, Award, Church, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms and Conditions | Gubaye Bet Orthodox LMS",
  description:
    "Read the terms, code of conduct, academic guidelines, and ecclesiastical provisions governing study on the Gubaye Bet Orthodox learning platform.",
  keywords: [
    "Orthodox LMS Terms",
    "Gubaye Bet Terms of Service",
    "EOTC learning terms",
    "Academic guidelines",
    "Ecclesiastical education",
  ],
};

export default function TermsPage() {
  const lastUpdated = "September 7, 2026";

  return (
    <main className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#292907]">
      <Navbar />

      {/* Header Banner */}
      <section className="pt-32 pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#E8E6DC] bg-white/60 backdrop-blur-xs">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF2E5] text-[#30402C] text-xs font-bold uppercase tracking-wider">
            <Scale className="w-3.5 h-3.5 text-[#30402C]" />
            Academic & Service Agreement
          </div>
          <h1 className="font-bricolage text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#292907]">
            Terms and Conditions
          </h1>
          <p className="font-manrope text-base sm:text-lg text-[#55574F] max-w-2xl mx-auto">
            These terms govern your access to authentic Ethiopian Orthodox Tewahedo Church learning,
            live liturgical sessions, and certificate verification through Gubaye Bet.
          </p>
          <p className="text-xs font-medium text-[#77796E]">Last Updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 space-y-12">
        {/* Core Commitments Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EFF2E5] text-[#30402C] flex items-center justify-center">
              <Church className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold">Orthodox Tradition</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed">
              Curricula conform to the historic teachings, dogma, canon law, and liturgical order of
              the Ethiopian Orthodox Tewahedo Church.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] text-[#856519] flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold">Authentic Certification</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed">
              Certificates reflect verified coursework, evaluated by qualified teachers and
              ecclesiastical review committees (*Gemgami*).
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F5EBEB] text-[#9B2C2C] flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold">Sacred Content Respect</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed">
              Course manuscripts, sacred chants (Zema), and commentaries are protected intellectual
              property licensed for personal devotion and study.
            </p>
          </div>
        </div>

        {/* Detailed Agreement */}
        <article className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E6DC] shadow-xs space-y-10 font-manrope text-[15px] leading-relaxed text-[#40423A]">
          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907]">
              1. Acceptance of Agreement
            </h2>
            <p>
              By creating an account, enrolling in courses, or utilizing the services provided by
              Gubaye Bet (&quot;the Platform&quot;, &quot;we&quot;, &quot;us&quot;), you acknowledge that you have read, understood,
              and agree to be bound by these Terms and Conditions and our{" "}
              <Link href="/privacy" className="text-[#30402C] font-bold underline hover:text-[#40572D]">
                Privacy Policy
              </Link>.
              If you do not agree, please discontinue platform use immediately.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907]">
              2. Eligibility & Account Responsibilities
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Account Accuracy:</strong> You agree to provide true, accurate, and current information
                upon registration. You are responsible for safeguarding your login credentials.
              </li>
              <li>
                <strong>One Learner Per Account:</strong> Accounts and course enrollments are personal.
                Sharing login credentials with multiple non-family individuals to bypass course tuition
                violates this agreement.
              </li>
              <li>
                <strong>Notification of Breach:</strong> You must immediately report any suspected
                unauthorized access to your account to{" "}
                <a href="mailto:supportgubaye@gmail.com" className="text-[#30402C] font-semibold underline">
                  supportgubaye@gmail.com
                </a>.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907]">
              3. Code of Conduct & Academic Integrity
            </h2>
            <p>
              Gubaye Bet is a sacred virtual learning community. Every student, teacher, and participant
              is expected to uphold Christian humility, mutual respect, and academic integrity:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Plagiarism & Cheating:</strong> Submitting another individual&apos;s audio chant recordings,
                Qene compositions, or written essays as your own will result in disqualification and certificate revocation.
              </li>
              <li>
                <strong>Classroom & Forum Demeanor:</strong> Defamation, blasphemy, commercial solicitation,
                harassment, or abusive speech in live classes, forums, or counseling channels is strictly prohibited.
              </li>
              <li>
                <strong>Ecclesiastical Reverence:</strong> Teachers and clergy instructors are spiritual mentors;
                interactions should reflect traditional Ethiopian Orthodox reverence and courtesy.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907]">
              4. Intellectual Property & Copyright Notice
            </h2>
            <p>
              All course curriculum materials, lecture videos, audio recordings (including traditional Saint Yared
              melodies and Deggwa), Ge&apos;ez manuscripts, slides, and branding are the property of Gubaye Bet
              and contributing EOTC scholars.
            </p>
            <div className="bg-[#FAF8F2] p-5 rounded-2xl border border-[#E8E6DC] text-sm space-y-2">
              <p className="font-bold text-[#292907]">Limited Educational License:</p>
              <p>
                Enrolled learners are granted a personal, revocable, non-exclusive, non-transferable license
                to view and stream course materials for private devotional and educational purposes. You may not
                re-upload, mirror, sell, broadcast, or republish platform audio, manuscripts, or video lectures
                without express written permission from church administrators.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907]">
              5. Course Fees & Direct Church Payment
            </h2>
            <p>
              To maintain cloud servers, stream high-fidelity audio/video, and support traditional clergy
              instructors, certain courses require a contribution fee. All course payments flow directly
              into church educational accounts managed by the diocese or church committee (*Gubaye Bet*).
            </p>
            <p>
              For details on cancellations, course transfers, and refund conditions, please consult our{" "}
              <Link href="/refund-policy" className="text-[#30402C] font-bold underline hover:text-[#40572D]">
                Refund & Cancellation Policy
              </Link>.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907]">
              6. Ecclesiastical Certification & Assessment
            </h2>
            <p>
              Certificates awarded by Gubaye Bet certify successful completion of the prescribed academic
              work under participating EOTC departments. Certificates include cryptographic or unique verification
              identifiers verifiable at <code>gubaye.org/verify</code>. We reserve the right to revoke certificates
              obtained fraudulently or through academic misconduct.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907]">
              7. Disclaimers & Limitation of Liability
            </h2>
            <p>
              While we make every effort to maintain continuous server availability and flawless video/audio
              delivery, educational services are provided &quot;as is&quot;. Gubaye Bet is not liable for temporary internet
              disruptions, power interruptions, or third-party telecom outages beyond our reasonable control.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907]">
              8. Applicable Law & Amicable Resolution
            </h2>
            <p>
              These Terms are governed by the laws of the Federal Democratic Republic of Ethiopia (including
              Proclamation No. 1205/2020 on Electronic Transactions). In the spirit of Christian brotherhood
              (1 Corinthians 6:1-7), any dispute or grievance shall first be submitted for amicable mediation
              through the church educational council.
            </p>
          </section>

          <section className="space-y-4 border-t border-[#E8E6DC] pt-8">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907]">
              9. Contact Information
            </h2>
            <p>For questions regarding these terms, please contact:</p>
            <div className="bg-[#FAF8F2] p-5 rounded-2xl space-y-2 border border-[#E8E6DC]">
              <p className="font-bold text-[#292907]">Gubaye Bet EOTC Platform Administration</p>
              <p className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-[#30402C]" />
                Debre Berhan & Addis Ababa, Ethiopia
              </p>
              <p className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-[#30402C]" />
                Email:{" "}
                <a href="mailto:supportgubaye@gmail.com" className="text-[#30402C] font-semibold underline">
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
