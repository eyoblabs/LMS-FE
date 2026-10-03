"use client";

import React, { useEffect, useState } from "react";
import { Award, Download, ExternalLink, ShieldCheck, Check } from "lucide-react";
import axiosInstance from "@/lib/axios";
import { useRoleGuard } from "@/hooks/useRoleGuard";
import BrandSplash from "@/components/ui/brand-splash";
import { useI18n } from "@/i18n";

interface CertificateItem {
  id: string;
  certificateNumber: string;
  courseTitle?: string;
  course?: { id: string; title: string };
  issuedAt: string;
  status: string;
  pdfUrl?: string | null;
  verifyUrl?: string;
}

export default function StudentCertificatesPage() {
  const { ready, allowed } = useRoleGuard(["student", "committee", "admission"]);
  const { language } = useI18n();
  const [certificates, setCertificates] = useState<CertificateItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!ready || !allowed) return;
    axiosInstance
      .get<CertificateItem[]>("/api/student/certificates")
      .then((res) => {
        setCertificates(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => setCertificates([]))
      .finally(() => setIsLoading(false));
  }, [ready, allowed]);

  if (!ready || !allowed) return <BrandSplash className="min-h-[80vh]" />;

  const handleCopy = (certNumber: string, id: string) => {
    navigator.clipboard.writeText(`https://gubaye.org/verify/${certNumber}`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bricolage font-bold text-[#1A2016] dark:text-[#ECF0E7]">
          {language === "am" ? "የእኔ የምስክር ወረቀቶች" : "My Certificates"}
        </h1>
        <p className="text-xs sm:text-sm text-[#707669] dark:text-[#A4AB9D] mt-1">
          {language === "am" ? "የተመረቁባቸውን ይፋዊ የምስክር ወረቀቶች ይመልከቱ እና ያውርዱ።" : "View and download your official accredited course completion credentials."}
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-44 rounded-2xl bg-white/60 dark:bg-[#182015]/60 border border-[#E8E6DC]/60 dark:border-[#2A3624]/50 p-6 space-y-4">
              <div className="h-4 w-32 rounded shimmer-medium" />
              <div className="h-6 w-3/4 rounded shimmer-strong" />
              <div className="h-3 w-1/2 rounded shimmer" />
            </div>
          ))}
        </div>
      ) : certificates.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F6EFDF] dark:bg-[#382E19] text-[#A6781D] dark:text-[#E2B755] flex items-center justify-center">
            <Award className="w-7 h-7" />
          </div>
          <h2 className="text-base font-bold text-[#1B2117] dark:text-[#ECF0E7]">No Certificates Earned Yet</h2>
          <p className="text-xs text-[#737A6B] dark:text-[#A3AA9C] max-w-md mx-auto">
            Complete your courses, pass your spiritual evaluations, and earn accredited official certificates.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certificates.map((cert) => {
            const title = cert.courseTitle || cert.course?.title || "Certificate of Completion";
            const date = cert.issuedAt ? new Date(cert.issuedAt).toLocaleDateString() : "";
            const proxyUrl = cert.pdfUrl ? `/api/proxy/pdf?url=${encodeURIComponent(cert.pdfUrl)}` : null;

            return (
              <div key={cert.id} className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-xs flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#805B10] dark:text-[#E6B85C]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D9A441]" />
                    <span>{cert.certificateNumber}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#1B2117] dark:text-[#ECF0E7]">{title}</h3>
                  <p className="text-xs text-[#737A6B] dark:text-[#A3AA9C]">Issued on {date}</p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[#F0EEDF] dark:border-[#283222]">
                  {proxyUrl && (
                    <a
                      href={proxyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-1.5 rounded-xl bg-[#30402C] hover:bg-[#3D5238] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-2xs transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleCopy(cert.certificateNumber, cert.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#232B1E] border border-[#E0DDCF] dark:border-[#323D2B] text-[#292907] dark:text-[#EAE7DC] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#FAF9F5] transition-colors cursor-pointer"
                  >
                    {copiedId === cert.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <ExternalLink className="w-3.5 h-3.5" />}
                    <span>{copiedId === cert.id ? "Copied Link" : "Verify Link"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
