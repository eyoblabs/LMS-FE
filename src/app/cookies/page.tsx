import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
import Link from "next/link";
import { Cookie, CheckCircle2, ShieldCheck, Settings, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Cookies Policy | Gubaye Bet Orthodox LMS",
  description:
    "Understand how Gubaye Bet uses strictly necessary cookies and privacy-friendly settings to keep your learning experience secure and seamless.",
  keywords: [
    "Cookies Policy",
    "LMS Cookie Consent",
    "Gubaye Bet Cookies",
    "Privacy and Cookies",
    "No-tracking educational platform",
  ],
};

export default function CookiesPolicyPage() {
  const lastUpdated = "September 7, 2026";

  return (
    <main className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#292907] dark:bg-[#14180f] dark:text-[#ece9dd]">
      <Navbar />

      {/* Header Banner */}
      <section className="pt-32 pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#E8E6DC] bg-white/60 backdrop-blur-xs dark:border-[#2a3624] dark:bg-[#1e2318]/60">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFF2E5] text-[#30402C] text-xs font-bold uppercase tracking-wider dark:bg-[#273523] dark:text-[#a8c99e]">
            <Cookie className="w-3.5 h-3.5 text-[#30402C] dark:text-[#a8c99e]" />
            Transparency & Consent
          </div>
          <h1 className="font-bricolage text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#292907] dark:text-[#ece9dd]">
            Cookies Policy
          </h1>
          <p className="font-manrope text-base sm:text-lg text-[#55574F] max-w-2xl mx-auto dark:text-[#c9ccbb]">
            We respect your digital privacy. We do not use commercial advertising cookies, cross-site trackers,
            or third-party analytics pixels.
          </p>
          <p className="text-xs font-medium text-[#77796E] dark:text-[#a0a597]">Last Updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 space-y-12">
        {/* Quick Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3 dark:bg-[#1e2318] dark:border-[#2a3624]">
            <div className="w-10 h-10 rounded-xl bg-[#EFF2E5] text-[#30402C] flex items-center justify-center dark:bg-[#273523] dark:text-[#a8c99e]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold text-[#292907] dark:text-[#ece9dd]">Essential Only</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed dark:text-[#c9ccbb]">
              Our cookies are strictly functional — keeping your session securely logged in and
              protecting against CSRF vulnerabilities.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3 dark:bg-[#1e2318] dark:border-[#2a3624]">
            <div className="w-10 h-10 rounded-xl bg-[#FDF6E2] text-[#856519] flex items-center justify-center dark:bg-[#38301a] dark:text-[#d9b96a]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold text-[#292907] dark:text-[#ece9dd]">Privacy-Enhanced Video</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed dark:text-[#c9ccbb]">
              Instructional video embeds use YouTube&apos;s Privacy-Enhanced Mode (<code>youtube-nocookie.com</code>),
              preventing tracking cookies unless clicked.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#E8E6DC] shadow-xs flex flex-col gap-3 dark:bg-[#1e2318] dark:border-[#2a3624]">
            <div className="w-10 h-10 rounded-xl bg-[#EAF2F8] text-[#1B4D7E] flex items-center justify-center dark:bg-[#1e2e3d] dark:text-[#7bb3e8]">
              <Settings className="w-5 h-5" />
            </div>
            <h2 className="font-bricolage text-lg font-bold text-[#292907] dark:text-[#ece9dd]">User Control</h2>
            <p className="font-manrope text-sm text-[#55574F] leading-relaxed dark:text-[#c9ccbb]">
              You can review, reject non-essential functional items, or clear your cookies via your
              browser settings at any time.
            </p>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <article className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8E6DC] shadow-xs space-y-10 font-manrope text-[15px] leading-relaxed text-[#40423A] dark:bg-[#1e2318] dark:border-[#2a3624] dark:text-[#c9ccbb]">
          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              1. What Are Cookies?
            </h2>
            <p>
              Cookies are small text files placed on your computer or mobile device when you visit a website.
              They allow web platforms to remember your actions, keep you logged into secure accounts, and
              remember display preferences (such as language or dark mode).
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              2. Cookies and Storage Mechanisms We Use
            </h2>
            <p>The following table lists every cookie and local storage item used by Gubaye Bet:</p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border border-[#E8E6DC] dark:border-[#2a3624] rounded-xl overflow-hidden text-sm">
                <thead className="bg-[#FAF8F2] dark:bg-[#151c12] font-bricolage text-[#292907] dark:text-[#ece9dd]">
                  <tr>
                    <th className="p-3 border-b border-[#E8E6DC] dark:border-[#2a3624]">Name</th>
                    <th className="p-3 border-b border-[#E8E6DC] dark:border-[#2a3624]">Category</th>
                    <th className="p-3 border-b border-[#E8E6DC] dark:border-[#2a3624]">Duration</th>
                    <th className="p-3 border-b border-[#E8E6DC] dark:border-[#2a3624]">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E6DC] dark:divide-[#2a3624]">
                  <tr>
                    <td className="p-3 font-mono text-xs font-semibold">access_token</td>
                    <td className="p-3 text-[#30402C] dark:text-[#a8c99e] font-semibold">Strictly Necessary</td>
                    <td className="p-3">7 days</td>
                    <td className="p-3">Secure HttpOnly cookie storing your authenticated student/teacher JWT token.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs font-semibold">refresh_token</td>
                    <td className="p-3 text-[#30402C] dark:text-[#a8c99e] font-semibold">Strictly Necessary</td>
                    <td className="p-3">30 days</td>
                    <td className="p-3">Secure HttpOnly cookie for seamless session renewal without re-login.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs font-semibold">theme</td>
                    <td className="p-3 text-[#856519] dark:text-[#d9b96a] font-semibold">Functional (Preferences)</td>
                    <td className="p-3">Persistent</td>
                    <td className="p-3">Remembers your light / dark mode preference in local storage.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs font-semibold">language</td>
                    <td className="p-3 text-[#856519] dark:text-[#d9b96a] font-semibold">Functional (Preferences)</td>
                    <td className="p-3">Persistent</td>
                    <td className="p-3">Remembers your preferred language (English / Amharic).</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs font-semibold">gubaye_cookie_consent_v1</td>
                    <td className="p-3 text-[#30402C] dark:text-[#a8c99e] font-semibold">Strictly Necessary</td>
                    <td className="p-3">1 year</td>
                    <td className="p-3">Records your cookie consent preference so the banner does not re-appear.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              3. Do You Need Cookie Consent? (Legal Basis)
            </h2>
            <p>
              Under the ePrivacy Directive and international data privacy regulations (such as GDPR):
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Strictly Necessary Cookies:</strong> Cookies required for authentication (such as
                <code>access_token</code>) do not legally require prior opt-in consent because the site cannot
                function without them. However, they must be transparently disclosed.
              </li>
              <li>
                <strong>Third-Party Tracking Cookies:</strong> Many websites use advertising pixels (Facebook,
                Google Ads, TikTok). <strong>Gubaye Bet uses none of these.</strong>
              </li>
              <li>
                <strong>Consent Banner:</strong> We provide our Cookie Consent Banner to give you full transparency
                and control over functional preferences and external media embeds.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              4. Third-Party Embeds & Privacy-Enhanced Video
            </h2>
            <p>
              To provide theological introduction videos and liturgical documentaries without exposing learners
              to Google advertising trackers, our video player runs in <strong>YouTube Privacy-Enhanced Mode</strong>
              (<code>https://www.youtube-nocookie.com</code>). In this mode, YouTube will not store information
              about visitors on your device unless you choose to play the video.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              5. How to Manage and Block Cookies
            </h2>
            <p>
              You can control or delete cookies directly within your web browser settings. Most modern browsers
              allow you to view what cookies are stored and delete them individually or en masse:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Google Chrome:</strong> Settings → Privacy and Security → Cookies and other site data</li>
              <li><strong>Mozilla Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data</li>
              <li><strong>Apple Safari:</strong> Preferences → Privacy → Manage Website Data</li>
              <li><strong>Microsoft Edge:</strong> Settings → Cookies and site permissions</li>
            </ul>
            <p className="text-xs text-[#77796E] dark:text-[#a0a597] mt-2">
              *Note: Blocking strictly necessary session cookies will prevent you from signing in to your student or teacher portal.
            </p>
          </section>

          <section className="space-y-4 border-t border-[#E8E6DC] dark:border-[#2a3624] pt-8">
            <h2 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">
              6. Questions & Inquiries
            </h2>
            <p>
              For questions regarding our cookies or data handling, please contact:
            </p>
            <div className="bg-[#FAF8F2] dark:bg-[#151c12] p-5 rounded-2xl space-y-1 border border-[#E8E6DC] dark:border-[#2a3624] text-sm">
              <p className="font-bold text-[#292907] dark:text-[#ece9dd]">Gubaye Bet Support Team</p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#30402C] dark:text-[#a8c99e]" />
                Email:{" "}
                <a href="mailto:supportgubaye@gmail.com" className="text-[#30402C] dark:text-[#d9a441] font-semibold underline">
                  supportgubaye@gmail.com
                </a>
              </p>
              <p className="text-xs text-[#77796E] dark:text-[#a0a597]">
                See also our{" "}
                <Link href="/privacy" className="underline font-medium text-[#30402C] dark:text-[#d9a441]">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/terms" className="underline font-medium text-[#30402C] dark:text-[#d9a441]">
                  Terms and Conditions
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
