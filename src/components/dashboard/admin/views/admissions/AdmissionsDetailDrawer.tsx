"use client";

import React, { useState } from "react";
import { X, CheckCircle2, XCircle, Clock, FileText, UserCheck, Phone, Mail } from "lucide-react";
import { AdmissionApplication, ApplicationDocument, ApplicationStatus } from "@/types/admin/admissions";
import { useI18n, type TranslationKey } from "@/i18n";

const DOCUMENT_TYPE_KEY: Record<ApplicationDocument["type"], TranslationKey> = {
  NATIONAL_ID: "adminAdmissions.docTypeNationalId",
  BAPTISM_CERTIFICATE: "adminAdmissions.docTypeBaptismCertificate",
  TRANSCRIPT: "adminAdmissions.docTypeTranscript",
  PHOTO: "adminAdmissions.docTypePhoto",
  OTHER: "adminAdmissions.docTypeOther",
};

interface AdmissionsDetailDrawerProps {
  application: AdmissionApplication | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (id: string, status: ApplicationStatus, notes?: string) => Promise<void>;
}

export function AdmissionsDetailDrawer({ application, isOpen, onClose, onStatusChange }: AdmissionsDetailDrawerProps) {
  const { t } = useI18n();
  const [adminNotes, setAdminNotes] = useState(application?.notes || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !application) return null;

  const handleAction = async (status: ApplicationStatus) => {
    setIsSubmitting(true);
    try {
      await onStatusChange(application.id, status, adminNotes);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Exact Frosted Glass Backdrop */}
      <div
        role="presentation"
        onClick={onClose}
        className="fixed inset-0 bg-black/20 backdrop-blur-md transition-opacity"
        style={{ backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-lg bg-white dark:bg-[#1A2218] border-l border-[#E8E6DC] dark:border-[#2A2F22] shadow-2xl flex flex-col justify-between">
          <div className="p-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E6DC] dark:border-[#2A2F22]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D9A441]">{t("adminAdmissions.dossierInspection")}</span>
                <h2 className="text-lg font-bold text-[#292907] dark:text-[#ECE9DD] font-manrope">{application.studentName}</h2>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#7E8272]" title={t("adminCommon.close")} aria-label={t("adminCommon.close")}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-[#F8F7F0] dark:bg-[#151B13] border border-[#E8E6DC] dark:border-[#2A2F22] space-y-2">
                <div className="flex items-center gap-2 text-[#7E8272] dark:text-[#A6A89B]"><Mail className="w-3.5 h-3.5 text-[#556B3A]" /> <span>{application.studentEmail}</span></div>
                {application.studentPhone && <div className="flex items-center gap-2 text-[#7E8272] dark:text-[#A6A89B]"><Phone className="w-3.5 h-3.5 text-[#556B3A]" /> <span>{application.studentPhone}</span></div>}
                <div className="pt-1 font-semibold text-[#292907] dark:text-[#ECE9DD]">{application.programName}</div>
              </div>

              <div>
                <h4 className="font-bold text-[#292907] dark:text-[#ECE9DD] uppercase text-[10px] tracking-wider mb-2">{t("adminAdmissions.supportingDocuments", { n: application.documents.length })}</h4>
                {application.documents.length === 0 ? (
                  <p className="text-[#7E8272] italic text-[11px]">{t("adminAdmissions.noDocumentsAttached")}</p>
                ) : (
                  <div className="space-y-2">
                    {application.documents.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-2.5 rounded-lg border border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0] dark:bg-[#121610]">
                        <div className="flex items-center gap-2 truncate">
                          <FileText className="w-4 h-4 text-[#D9A441] shrink-0" />
                          <span className="truncate text-xs font-medium text-[#292907] dark:text-[#ECE9DD]">{doc.originalName}</span>
                        </div>
                        <span className="text-[10px] uppercase font-bold text-[#7E8272] shrink-0">{t(DOCUMENT_TYPE_KEY[doc.type])}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-bold text-[#292907] dark:text-[#ECE9DD] uppercase text-[10px] tracking-wider mb-1.5">{t("adminAdmissions.reviewerNotes")}</h4>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder={t("adminAdmissions.reviewerNotesPlaceholder")}
                  rows={3}
                  className="w-full p-2.5 rounded-lg bg-[#F8F7F0] dark:bg-[#121610] border border-[#E8E6DC] dark:border-[#2A2F22] text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#D9A441]"
                />
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[#E8E6DC] dark:border-[#2A2F22] bg-[#F8F7F0]/50 dark:bg-[#141B12]/50 flex items-center justify-end gap-2">
            <button onClick={() => handleAction("REJECTED")} disabled={isSubmitting} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-300 dark:border-rose-900/50 text-rose-600 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/20 disabled:opacity-50">
              <XCircle className="w-3.5 h-3.5" /> {t("adminAdmissions.actionReject")}
            </button>
            <button onClick={() => handleAction("UNDER_REVIEW")} disabled={isSubmitting} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-300 dark:border-blue-900/50 text-blue-600 text-xs font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/20 disabled:opacity-50">
              <Clock className="w-3.5 h-3.5" /> {t("adminStatus.underReview")}
            </button>
            <button onClick={() => handleAction("APPROVED")} disabled={isSubmitting} className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#30402C] hover:bg-[#40572D] text-white text-xs font-bold shadow-sm disabled:opacity-50">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#D9A441]" /> {t("adminAdmissions.approveAdmission")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
