"use client";

import React, { useState, useEffect } from "react";
import { Plus, AlertTriangle } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherCertificatesStore, useTeacherCoursesStore } from "@/stores/teacher";
import { teacherApi } from "@/lib/api/teacherApi";
import { Student } from "@/types/teacher";
import { GenerateCertificateModal } from "./certificates/GenerateCertificateModal";
import { RevokeCertificateModal } from "./certificates/RevokeCertificateModal";
import { CertificateRowItem } from "./certificates/CertificateRowItem";

interface TeacherCertificatesViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

export function TeacherCertificatesView({ onOpenModal }: TeacherCertificatesViewProps) {
  const [generateOpen, setGenerateOpen] = useState(false);
  const [revokeOpenFor, setRevokeOpenFor] = useState<{ id: string; name: string } | null>(null);

  const {
    certificates,
    isGenerating,
    error,
    generateCertificate,
    revokeCertificate,
  } = useTeacherCertificatesStore();
  const { courses, fetchCourses } = useTeacherCoursesStore();
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    fetchCourses();
    teacherApi
      .getStudents()
      .then(setStudents)
      .catch(() => setStudents([]));
  }, [fetchCourses]);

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
      {/* HEADER */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            Certificates
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            Issue and manage completion certificates for your students.
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
          onClick={() => setGenerateOpen(true)}
        >
          <Plus className="w-4 h-4" />
          Generate Certificate
        </button>
      </section>

      {error && (
        <div className="flex items-center gap-2 bg-[#F8E3E3] border border-[#F0C8C0] text-[#A33A2C] rounded-xl px-4 py-3 text-xs font-bold">
          <AlertTriangle className="w-4 h-4" />
          {error}
        </div>
      )}

      {/* GENERATED LIST */}
      <div className="bg-white border border-[#E8E6DC] rounded-xl overflow-hidden shadow-xs">
        <div className="px-4 sm:px-5 py-4 border-b border-[#F2F1EA]">
          <h2 className="text-sm font-bold font-bricolage text-[#292907]">Recently issued</h2>
        </div>
        {certificates.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#77796E]">
            No certificates generated in this session yet.
          </div>
        ) : (
          <div className="divide-y divide-[#EFEEE7]">
            {certificates.map((cert) => (
              <CertificateRowItem
                key={cert.id}
                cert={cert}
                onOpenRevoke={setRevokeOpenFor}
              />
            ))}
          </div>
        )}
      </div>

      {/* MODALS */}
      {generateOpen && (
        <GenerateCertificateModal
          students={students}
          courses={courses}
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
    </div>
  );
}
