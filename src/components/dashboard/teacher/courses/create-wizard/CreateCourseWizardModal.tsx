"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { useTeacherCoursesStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { WizardStepperHeader } from "./WizardStepperHeader";
import { Step1Method } from "./Step1Method";
import { Step2ProgramType } from "./Step2ProgramType";
import { Step3BasicInfo } from "./Step3BasicInfo";
import { Step4PricingCategory } from "./Step4PricingCategory";
import { Step5MediaSeo } from "./Step5MediaSeo";
import { Step6ReviewSubmit } from "./Step6ReviewSubmit";

interface CreateCourseWizardModalProps {
  onClose: () => void;
  onSuccess: (courseId: string) => void;
}

export function CreateCourseWizardModal({
  onClose,
  onSuccess,
}: CreateCourseWizardModalProps) {
  const { t } = useI18n();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    method: "self-service" as "self-service" | "assisted",
    programType: "long-term" as "long-term" | "short",
    title: "",
    titleAmharic: "",
    shortDescription: "",
    fullDescription: "",
    prerequisites: "",
    targetAudience: "",
    category: "ቅኔ ቤት",
    associatedProgram: "none",
    pricingType: "free" as "free" | "paid" | "sponsored",
    price: "0.00",
    enrollmentMode: "Self-paced",
    seoTitle: "",
    seoKeywords: "qene, orthodox, poetry, ge'ez",
    seoDescription: "",
  });

  const { createCourse } = useTeacherCoursesStore();

  const handleFieldChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (step < 6) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else onClose();
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    const priceAmount =
      formData.pricingType === "free"
        ? 0
        : Math.round(Number(formData.price) * 100) || 0;

    const newCourse = await createCourse({
      title: formData.title.trim() || "Foundations of Qene Composition",
      title_amharic: formData.titleAmharic.trim() || "የቅኔ ጥናት መሠረት",
      course_type: formData.programType === "long-term" ? "long_term" : "short_term",
      is_free: formData.pricingType === "free",
      price: priceAmount,
    });

    setSubmitting(false);
    if (newCourse) {
      onClose();
      onSuccess(newCourse.id);
    }
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-scaleUp">
        {/* Wizard Stepper Header */}
        <WizardStepperHeader
          currentStep={Math.min(step, 5)}
          onClose={onClose}
        />

        {/* Wizard Step Body */}
        <div className="p-6 flex-1 overflow-y-auto min-h-0 bg-white dark:bg-[#151C12]">
          {step === 1 && (
            <Step1Method
              value={formData.method}
              onChange={(m) => setFormData((prev) => ({ ...prev, method: m }))}
            />
          )}

          {step === 2 && (
            <Step2ProgramType
              value={formData.programType}
              onChange={(p) => setFormData((prev) => ({ ...prev, programType: p }))}
            />
          )}

          {step === 3 && (
            <Step3BasicInfo
              title={formData.title}
              titleAmharic={formData.titleAmharic}
              shortDescription={formData.shortDescription}
              fullDescription={formData.fullDescription}
              prerequisites={formData.prerequisites}
              targetAudience={formData.targetAudience}
              onChange={handleFieldChange}
            />
          )}

          {step === 4 && (
            <Step4PricingCategory
              category={formData.category}
              associatedProgram={formData.associatedProgram}
              pricingType={formData.pricingType}
              price={formData.price}
              enrollmentMode={formData.enrollmentMode}
              onChange={handleFieldChange}
            />
          )}

          {step === 5 && (
            <Step5MediaSeo
              seoTitle={formData.seoTitle}
              seoKeywords={formData.seoKeywords}
              seoDescription={formData.seoDescription}
              onChange={handleFieldChange}
            />
          )}

          {step === 6 && (
            <Step6ReviewSubmit
              method={formData.method}
              programType={formData.programType}
              confirmed={confirmed}
              onConfirmChange={setConfirmed}
            />
          )}
        </div>

        {/* Wizard Footer */}
        <div className="p-6 py-4 bg-[#FAFAF6] dark:bg-[#10150E] border-t border-[#EFEEE7] dark:border-[#2A3624] flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            className="px-5 py-2.5 bg-white dark:bg-[#1A2217] border border-[#D8D8CC] dark:border-[#2A3624] text-[#38452E] dark:text-[#D1D5DB] font-bold text-xs rounded-xl hover:bg-gray-100 dark:hover:bg-[#222E1F] transition-colors cursor-pointer"
            onClick={handleBack}
          >
            {step === 1 ? t("courseCreation.cancel") : t("courseCreation.back")}
          </button>

          {step < 6 ? (
            <button
              type="button"
              className="px-6 py-2.5 bg-[#30402C] hover:bg-[#42563A] dark:bg-[#3D5237] dark:hover:bg-[#4E6847] text-white font-bold text-xs rounded-xl transition-colors cursor-pointer shadow-xs"
              onClick={handleNext}
            >
              {t("courseCreation.continue")}
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting || !confirmed}
              className="px-6 py-2.5 bg-[#30402C] hover:bg-[#42563A] dark:bg-[#3D5237] dark:hover:bg-[#4E6847] text-white font-bold text-xs rounded-xl transition-colors disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shadow-xs"
              onClick={handleSubmit}
            >
              {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {submitting ? t("courseCreation.creating") : t("courseCreation.submitCourse")}
            </button>
          )}
        </div>
      </div>
    </ModalPortal>
  );
}
