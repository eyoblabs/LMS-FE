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

interface TeacherCertificatesViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

export function TeacherCertificatesView({ onOpenModal }: TeacherCertificatesViewProps) {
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
          <h1 className="text-xl sm:text-2xl font-bold font-bricolage text-[#FAF9F3]">
            Certificates &amp; Credentials
          </h1>
          <p className="text-xs sm:text-sm text-[#C5C4B8] mt-0.5">
            Issue, verify, and revoke course completion certificates.
          </p>
        </div>
        <button
          onClick={() => (onOpenModal ? onOpenModal("create") : setGenerateOpen(true))}
          className="px-4 py-2.5 bg-linear-to-r from-[#D9A441] to-[#8C6B22] text-[#1C1D17] font-bold text-xs rounded-xl hover:opacity-95 shadow-md shadow-[#D9A441]/20 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Issue Certificate
        </button>
      </div>

      {/* Error alert */}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-900/30 border border-red-500/30 rounded-xl text-red-300 text-xs">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Table Card */}
      <div className="bg-[#1C1D17]/40 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-sm font-bold font-bricolage text-[#FAF9F3]">
            Issued Certificates ({certificates.length})
          </h2>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-xs text-[#A1A397]">Loading certificates...</div>
        ) : certificates.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#A1A397]">
            No certificates issued yet. Click &quot;Issue Certificate&quot; to award a student.
          </div>
        ) : (
          <div className="divide-y divide-white/5">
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
