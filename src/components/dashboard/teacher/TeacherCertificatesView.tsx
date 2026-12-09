"use client";

import React, { useState, useEffect } from "react";
import { Plus, AlertTriangle } from "lucide-react";
import { TeacherModal } from "@/data/data";
import {
  useTeacherCertificatesStore,
  useTeacherCoursesStore,
  useTeacherStudentsStore,
} from "@/stores/teacher";
import { Certificate } from "@/types/teacher";
import { GenerateCertificateModal } from "./certificates/GenerateCertificateModal";
import { RevokeCertificateModal } from "./certificates/RevokeCertificateModal";
import { CertificateRowItem } from "./certificates/CertificateRowItem";
import { CertificatePreviewModal } from "./certificates/CertificatePreviewModal";
import { useI18n } from "@/i18n";
import { PortalPrintButton } from "@/components/shared/PortalPrintButton";

interface TeacherCertificatesViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

export function TeacherCertificatesView({ onOpenModal }: TeacherCertificatesViewProps) {
  const { t } = useI18n();
  const [generateOpen, setGenerateOpen] = useState(false);
  const [revokeOpenFor, setRevokeOpenFor] = useState<{ id: string; name: string } | null>(null);
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null);

  const {
    certificates,
    isLoading,
    isGenerating,
    error,
    fetchCertificates,
    generateCertificate,
    revokeCertificate,
  } = useTeacherCertificatesStore();
  const { courses, fetchCourses } = useTeacherCoursesStore();
  const { students, fetchStudents } = useTeacherStudentsStore();

  useEffect(() => {
    fetchCourses();
    fetchCertificates();
    fetchStudents();
  }, [fetchCourses, fetchCertificates, fetchStudents]);

  const handleGenerateSubmit = async (studentId: string, courseId: string) => {
    const created = await generateCertificate(studentId, courseId);
    if (created) {
      setGenerateOpen(false);
    }
  };

  const handleRevokeConfirm = async (reason: string) => {
    if (!revokeOpenFor) return;
    const ok = await revokeCertificate(revokeOpenFor.id, reason);
    if (ok) {
      setRevokeOpenFor(null);
    }
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("certificates.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1.5">
            {t("certificates.subtitle")}
          </p>
        </div>
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <PortalPrintButton label={t("simplePrint.printBtn")} />
          <button
            onClick={() => (onOpenModal ? onOpenModal("create") : setGenerateOpen(true))}
            className="no-print px-4 py-2.5 bg-[#30402C] hover:bg-[#42563A] text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> {t("certificates.issueCta")}
          </button>
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-[#FDF3F1] border border-[#F0C8C0] rounded-xl text-[#A33A2C] text-xs">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-[#E8E6DC] overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#EFEEE7] flex items-center justify-between">
          <h2 className="text-sm font-bold font-bricolage text-[#292907]">
            {t("certificates.issuedHeader", { count: certificates.length })}
          </h2>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-xs text-[#A1A397]">{t("certificates.loading")}</div>
        ) : certificates.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#A1A397]">
            {t("certificates.emptyState")}
          </div>
        ) : (
          <div className="divide-y divide-[#EFEEE7]">
            {certificates.map((cert) => (
              <CertificateRowItem
                key={cert.id}
                cert={cert}
                onOpenPreview={(c: Certificate) => setPreviewCert(c)}
                onOpenRevoke={(target: { id: string; name: string }) => setRevokeOpenFor(target)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {generateOpen && (
        <GenerateCertificateModal
          courses={courses}
          students={students}
          isGenerating={isGenerating}
          onClose={() => setGenerateOpen(false)}
          onSubmit={handleGenerateSubmit}
        />
      )}

      {revokeOpenFor && (
        <RevokeCertificateModal
          cert={revokeOpenFor}
          onClose={() => setRevokeOpenFor(null)}
          onConfirm={handleRevokeConfirm}
        />
      )}

      {previewCert && (
        <CertificatePreviewModal
          cert={previewCert}
          onClose={() => setPreviewCert(null)}
        />
      )}
    </div>
  );
}
