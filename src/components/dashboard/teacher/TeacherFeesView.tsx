"use client";

import React, { useState, useEffect } from "react";
import { Plus, AlertTriangle } from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherFeesStore, useTeacherCoursesStore } from "@/stores/teacher";
import { FeeSchedule } from "@/types/teacher";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { FeeScheduleModal, FeeFormState } from "./fees/FeeScheduleModal";
import { FeeCardItem } from "./fees/FeeCardItem";
import { useI18n } from "@/i18n";

interface TeacherFeesViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

const emptyForm: FeeFormState = { amount: "", currency: "ETB", dueDate: "", isActive: true };

export function TeacherFeesView({ onOpenModal }: TeacherFeesViewProps) {
  const { t } = useI18n();
  const [courseId, setCourseId] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<FeeFormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [feeToDelete, setFeeToDelete] = useState<FeeSchedule | null>(null);
  const [isDeletePending, setIsDeletePending] = useState(false);

  const { feesByCourse, isLoading, error, fetchFees, createFee, updateFee, deleteFee } = useTeacherFeesStore();
  const { courses, fetchCourses } = useTeacherCoursesStore();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  useEffect(() => {
    if (courseId) {
      fetchFees(courseId);
    }
  }, [courseId, fetchFees]);

  const fees = courseId ? feesByCourse[courseId] || [] : [];

  const openCreate = () => {
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (fee: FeeSchedule) => {
    setForm({
      id: fee.id,
      amount: String((fee.amount ?? 0) / 100),
      currency: fee.currency || "ETB",
      dueDate: fee.dueDate ? new Date(fee.dueDate).toISOString().slice(0, 10) : "",
      isActive: !!fee.isActive,
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!courseId) return;
    const amount = Math.round(Number(form.amount) * 100);
    if (Number.isNaN(amount) || amount < 0) return;

    setSaving(true);
    const payload = {
      amount,
      currency: form.currency,
      due_date: form.dueDate ? new Date(form.dueDate).toISOString() : undefined,
      is_active: form.isActive,
    };

    const ok = form.id
      ? await updateFee(courseId, form.id, payload)
      : !!(await createFee(courseId, payload));

    setSaving(false);
    if (ok) {
      setModalOpen(false);
      setForm(emptyForm);
    }
  };

  const handleDelete = (fee: FeeSchedule) => {
    setFeeToDelete(fee);
  };

  const confirmDelete = async () => {
    if (!courseId || !feeToDelete) return;
    setIsDeletePending(true);
    const ok = await deleteFee(courseId, feeToDelete.id);
    setIsDeletePending(false);
    setFeeToDelete(null);
    if (ok) fetchFees(courseId);
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("fees.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            {t("fees.subtitle")}
          </p>
        </div>
        {courseId && (
          <button
            type="button"
            className="flex items-center gap-1.5 px-4 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
            onClick={openCreate}
          >
            <Plus className="w-4 h-4" />
            {t("fees.addFeeCta")}
          </button>
        )}
      </section>

      {/* COURSE SELECTOR */}
      <div className="max-w-md">
        <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("fees.selectCourseLabel")}</label>
        <select
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#30402C]"
        >
          <option value="">{t("fees.selectCoursePlaceholder")}</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-[#F8E3E3] border border-[#F0C8C0] text-[#A33A2C] rounded-xl px-4 py-3 text-xs font-bold">
          <AlertTriangle className="w-4 h-4" />
          {error}
        </div>
      )}

      {isLoading && (
        <div className="flex justify-center items-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-3 border-[#30402C] border-t-transparent" />
        </div>
      )}

      {/* FEE SCHEDULE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courseId && !isLoading && fees.length === 0 && (
          <div className="col-span-full py-12 text-center text-xs text-[#77796E] bg-white border border-dashed border-[#D8D8CC] rounded-xl">
            {t("fees.emptyState")}
          </div>
        )}
        {fees.map((fee) => (
          <FeeCardItem key={fee.id} fee={fee} onEdit={openEdit} onDelete={handleDelete} />
        ))}
      </div>

      {modalOpen && (
        <FeeScheduleModal
          form={form}
          saving={saving}
          onClose={() => setModalOpen(false)}
          onChangeForm={setForm}
          onSave={handleSave}
        />
      )}

      <ConfirmDialog
        open={!!feeToDelete}
        title={t("fees.deleteTitle")}
        highlightText={feeToDelete ? `ETB ${feeToDelete.amount}` : undefined}
        message={t("fees.deleteMessage")}
        confirmLabel={t("fees.deleteConfirmLabel")}
        isPending={isDeletePending}
        onConfirm={confirmDelete}
        onCancel={() => setFeeToDelete(null)}
      />
    </div>
  );
}
