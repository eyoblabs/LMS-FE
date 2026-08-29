"use client";

import { useState, useEffect, useRef } from "react";
import {
  X,
  Download,
  Check,
  Link as LinkIcon,
  Award,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { PdfViewer } from "@/components/ui/pdf-viewer";
import { Certificate } from "@/types/teacher";
import { useTeacherCertificatesStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";

interface CertificatePreviewModalProps {
  cert: Certificate;
  onClose: () => void;
}

export const CertificatePreviewModal = ({
  cert,
  onClose,
}: CertificatePreviewModalProps) => {
  const [copied, setCopied] = useState(false);
  const { t } = useI18n();
  const fetchCertificateDetail = useTeacherCertificatesStore(
    (s) => s.fetchCertificateDetail
  );
  const raw = cert as unknown as Record<string, unknown>;
  const initialPdfUrl =
    cert.pdfUrl ||
    (typeof raw.pdf_url === "string" ? raw.pdf_url : null);

  const [resolvedPdfUrl, setResolvedPdfUrl] = useState<string | null>(initialPdfUrl);
  const [fetchingDetail, setFetchingDetail] = useState(!initialPdfUrl);
  const pollCountRef = useRef(0);

  const qrUrl =
    cert.qrCodeUrl ||
    (typeof raw.qr_code_url === "string" ? raw.qr_code_url : null);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    let isCancelled = false;

    const fetchDetail = async () => {
      try {
        const detail = await fetchCertificateDetail(cert.id);
        if (isCancelled) return;
        const detailRaw = detail as unknown as Record<string, unknown>;
        const url =
          detail?.pdfUrl ||
          (typeof detailRaw?.pdf_url === "string" ? detailRaw.pdf_url : null);

        if (url) {
          setResolvedPdfUrl(url);
          setFetchingDetail(false);
          return;
        }
      } catch (err) {
        console.error("Failed to fetch certificate detail:", err);
      } finally {
        if (!isCancelled && pollCountRef.current >= 4) {
          setFetchingDetail(false);
        }
      }

      pollCountRef.current += 1;
      if (pollCountRef.current < 5 && !isCancelled) {
        timer = setTimeout(fetchDetail, 2000);
      }
    };

    fetchDetail();

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [cert.id, fetchCertificateDetail]);

  const handleCopyLink = () => {
    const certNumber =
      cert.certificateNumber ||
      (typeof raw.certificate_number === "string"
        ? raw.certificate_number
        : null) ||
      cert.id;
    const url = `https://gubaye.org/verify/${certNumber}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const studentName =
    cert.studentName ||
    (typeof raw.student_name === "string" ? raw.student_name : null) ||
    t("certificates.fallbackStudentName");

  const courseTitle =
    cert.courseTitle ||
    (typeof raw.course_title === "string" ? raw.course_title : null) ||
    t("certificates.fallbackCourseTitle");

  const proxyPdfUrl = resolvedPdfUrl
    ? `/api/proxy/pdf?url=${encodeURIComponent(resolvedPdfUrl)}`
    : null;

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white dark:bg-[#151610]/95 backdrop-blur-md rounded-3xl shadow-2xl w-full max-w-4xl p-4 sm:p-6 max-h-[96vh] overflow-y-auto flex flex-col space-y-4 border border-[#E8E6DC] dark:border-[#333A2E] text-[#292907] dark:text-[#F5F4EE]">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#E8E6DC] dark:border-[#333A2E] pb-3.5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#30402C] dark:bg-[#2A3322] flex items-center justify-center text-white dark:text-[#D9A441] shadow-xs">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold font-bricolage text-[#292907] dark:text-[#FAF9F3] tracking-wide">
                {t("certificates.completionTitle")}
              </h2>
              <p className="text-xs text-[#77796E] dark:text-[#C5C4B8]">
                {String(studentName)} · {String(courseTitle)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {proxyPdfUrl && (
              <a
                href={proxyPdfUrl}
                target="_blank"
                rel="noreferrer"
                title={t("certificates.openPdfTitle")}
                className="px-3.5 py-1.5 bg-white dark:bg-[#23241C] border border-[#E8E6DC] dark:border-[#333A2E] text-[#292907] dark:text-[#FAF9F3] font-bold text-xs rounded-xl hover:bg-[#FAF9F3] dark:hover:bg-[#323326] transition-all flex items-center gap-1 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#556B3A] dark:text-[#F0C75E]" />
                <span className="hidden sm:inline">{t("certificates.open")}</span>
              </a>
            )}

            {proxyPdfUrl && (
              <a
                href={proxyPdfUrl}
                target="_blank"
                rel="noreferrer"
                download
                title={t("certificates.downloadPdfTitle")}
                className="px-3.5 py-1.5 bg-[#30402C] text-white hover:bg-[#40572D] font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t("certificates.downloadPdf")}</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleCopyLink}
              title={t("certificates.copyLinkTitle")}
              className="px-3.5 py-1.5 bg-white dark:bg-[#23241C] border border-[#E8E6DC] dark:border-[#333A2E] text-[#292907] dark:text-[#FAF9F3] font-bold text-xs rounded-xl hover:bg-[#FAF9F3] dark:hover:bg-[#323326] transition-all flex items-center gap-1 cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#5F8744]" />
              ) : (
                <LinkIcon className="w-3.5 h-3.5 text-[#556B3A] dark:text-[#F0C75E]" />
              )}
              <span className="hidden sm:inline">
                {copied ? t("certificates.copied") : t("certificates.verifyLink")}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#77796E] dark:text-gray-400 hover:text-[#292907] dark:hover:text-white rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Display */}
        <div className="w-full min-h-[480px] rounded-xl overflow-hidden bg-[#FAF9F3] dark:bg-black/30 border border-[#E8E6DC] dark:border-[#333A2E] flex items-center justify-center">
          {proxyPdfUrl ? (
            <PdfViewer url={proxyPdfUrl} className="py-4 px-2 w-full" />
          ) : fetchingDetail ? (
            <div className="flex flex-col items-center gap-3 py-16 text-[#77796E] dark:text-[#C5C4B8]">
              <Loader2 className="w-8 h-8 animate-spin text-[#30402C] dark:text-[#D9A441]" />
              <p className="text-sm font-bold">{t("certificates.loadingDetails")}</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 py-16 text-[#77796E] dark:text-[#C5C4B8] text-center px-4">
              <Loader2 className="w-8 h-8 animate-spin text-[#30402C] dark:text-[#D9A441]" />
              <p className="text-sm font-bold">
                {t("certificates.generating")}
              </p>
              <p className="text-xs text-[#A1A397]">
                {t("certificates.generatingOfficialDocument")}
              </p>
              {qrUrl && (
                <div className="mt-4 p-3 bg-white rounded-lg shadow-md border border-[#E8E6DC]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={qrUrl}
                    alt={t("certificates.verificationQrAlt")}
                    className="w-24 h-24"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </ModalPortal>
  );
};
