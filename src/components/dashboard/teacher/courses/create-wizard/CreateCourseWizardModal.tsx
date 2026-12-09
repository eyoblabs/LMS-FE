"use client";

import React, { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { useTeacherCoursesStore, useTeacherUIStore } from "@/stores/teacher";
import { useI18n } from "@/i18n";
import { WizardStepperHeader } from "./WizardStepperHeader";
import { Step1Method } from "./Step1Method";
import { Step2ProgramType } from "./Step2ProgramType";
import { Step3BasicInfo } from "./Step3BasicInfo";
import { Step4PricingCategory } from "./Step4PricingCategory";
import { Step5MediaSeo } from "./Step5MediaSeo";
import { Step6ReviewSubmit } from "./Step6ReviewSubmit";
import {
  Step2AssistedMaterials,
  type CourseMaterialItem,
} from "./Step2AssistedMaterials";
import { Step3AssistedReview } from "./Step3AssistedReview";

interface CreateCourseWizardModalProps {
  onClose: () => void;
  onSuccess: (courseId: string) => void;
}

let materialIdCounter = 0;

export function CreateCourseWizardModal({
  onClose,
  onSuccess,
}: CreateCourseWizardModalProps) {
  const { t } = useI18n();
  const isSimpleMode = useTeacherUIStore((s) => s.isSimpleMode);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [materials, setMaterials] = useState<CourseMaterialItem[]>([]);
  const [assistedDone, setAssistedDone] = useState(false);
  const [thumbnail, setThumbnail] = useState<File | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    method: (isSimpleMode ? "assisted" : "self-service") as "self-service" | "assisted",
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
    currency: "ETB",
    enrollmentMode: "Self-paced",
    seoTitle: "",
    seoKeywords: "qene, orthodox, poetry, ge'ez",
    seoDescription: "",
  });

  const { createCourse, uploadCourseMaterial, submitCourseForReview, uploadThumbnail } =
    useTeacherCoursesStore();

  const isAssisted = formData.method === "assisted";
  const totalSteps = isAssisted ? 3 : 6;

  const handleFieldChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const validateStep = (current: number): string | null => {
    if (isAssisted) {
      if (current === 2 && !formData.title.trim()) {
        return t("courseCreation.titleRequired");
      }
    } else {
      if (current === 3) {
        if (!formData.title.trim()) {
          return t("courseCreation.titleRequired");
        }
        if (!formData.fullDescription.trim()) {
          return t("courseCreation.descriptionRequired");
        }
      }
      if (current === 5 && !thumbnail) {
        return t("courseCreation.thumbnailRequired");
      }
    }
    return null;
  };

  const handleNext = () => {
    const validationError = validateStep(step);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else onClose();
  };

  const addMaterials = (files: File[]) => {
    setMaterials((prev) => [
      ...prev,
      ...files.map((file) => ({
        id: `material-${++materialIdCounter}`,
        file,
        kind: "other" as CourseMaterialItem["kind"],
      })),
    ]);
    setError(null);
  };

  const removeMaterial = (id: string) => {
    setMaterials((prev) => prev.filter((m) => m.id !== id));
  };

  const changeMaterialKind = (id: string, kind: CourseMaterialItem["kind"]) => {
    setMaterials((prev) => prev.map((m) => (m.id === id ? { ...m, kind } : m)));
  };

  const handleSelfServiceSubmit = async () => {
    if (!formData.title.trim()) {
      setError(t("courseCreation.titleRequired"));
      setStep(3);
      return;
    }
    if (!formData.fullDescription.trim()) {
      setError(t("courseCreation.descriptionRequired"));
      setStep(3);
      return;
    }
    if (!thumbnail) {
      setError(t("courseCreation.thumbnailRequired"));
      setStep(5);
      return;
    }
    setSubmitting(true);
    setError(null);
    const priceAmount =
      formData.pricingType === "free"
        ? 0
        : Math.round(Number(formData.price) * 100) || 0;

    const newCourse = await createCourse({
      title: formData.title.trim(),
      title_amharic: formData.titleAmharic.trim() || undefined,
      description: formData.fullDescription.trim(),
      short_description: formData.shortDescription.trim() || undefined,
      course_type:
        formData.programType === "long-term" ? "long_term" : "short_term",
      is_free: formData.pricingType === "free",
      price: priceAmount,
      currency: formData.currency,
    });

    if (!newCourse) {
      setSubmitting(false);
      return;
    }

    if (thumbnail) {
      await uploadThumbnail(newCourse.id, thumbnail);
    }

    setSubmitting(false);
    onClose();
    onSuccess(newCourse.id);
  };

  const handleAssistedSubmit = async () => {
    if (!formData.title.trim()) {
      setError(t("courseCreation.titleRequired"));
      return;
    }
    setSubmitting(true);
    setError(null);

    const newCourse = await createCourse({
      title: formData.title.trim(),
      title_amharic: formData.titleAmharic.trim() || undefined,
      course_type:
        formData.programType === "long-term" ? "long_term" : "short_term",
      is_free: true,
      price: 0,
    });

    if (!newCourse) {
      setSubmitting(false);
      return;
    }

    let ok = true;
    for (const item of materials) {
      const success = await uploadCourseMaterial(newCourse.id, item.file, item.kind);
      if (!success) ok = false;
    }

    if (materials.length === 0) {
      const submitted = await submitCourseForReview(newCourse.id);
      if (!submitted) ok = false;
    }

    setSubmitting(false);
    if (ok) {
      useTeacherCoursesStore.getState().fetchCourses();
      setAssistedDone(true);
    } else {
      setError(t("courseCreation.fillRequiredFields"));
    }
  };

  const handleSubmit = () => {
    if (isAssisted) handleAssistedSubmit();
    else handleSelfServiceSubmit();
  };

  if (assistedDone) {
    return (
      <ModalPortal onClose={onClose}>
        <div className="bg-white dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] rounded-3xl shadow-2xl w-full max-w-md p-8 flex flex-col items-center text-center animate-scaleUp">
          <div className="w-16 h-16 rounded-full bg-[#E0ECD7] dark:bg-[#253320] text-[#477337] dark:text-[#A3C982] flex items-center justify-center mb-5">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0] mb-2">
            {t("courseCreation.assistedDoneTitle")}
          </h2>
          <p className="text-xs text-[#77796E] dark:text-[#9CA3AF] font-medium leading-relaxed mb-6">
            {t("courseCreation.assistedDoneDesc")}
          </p>
          <button
            type="button"
            className="px-6 py-2.5 bg-[#30402C] hover:bg-[#42563A] dark:bg-[#3D5237] dark:hover:bg-[#4E6847] text-white font-bold text-xs rounded-xl transition-colors cursor-pointer shadow-xs"
            onClick={onClose}
          >
            {t("courseCreation.done")}
          </button>
        </div>
      </ModalPortal>
    );
  }

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-scaleUp">
        {/* Wizard Stepper Header */}
        <WizardStepperHeader
          currentStep={Math.min(step, isAssisted ? 3 : 5)}
          method={formData.method}
          onClose={onClose}
          isSimpleMode={isSimpleMode}
        />

        {/* Wizard Step Body */}
        <div className="p-6 flex-1 overflow-y-auto min-h-0 bg-white dark:bg-[#151C12]">
          {step === 1 && (
            <Step1Method
              value={formData.method}
              onChange={(m) => setFormData((prev) => ({ ...prev, method: m }))}
              isSimpleMode={isSimpleMode}
            />
          )}

          {isAssisted ? (
            <>
              {step === 2 && (
                <Step2AssistedMaterials
                  title={formData.title}
                  notes={formData.fullDescription}
                  files={materials}
                  onChange={handleFieldChange}
                  onAddFiles={addMaterials}
                  onRemoveFile={removeMaterial}
                  onKindChange={changeMaterialKind}
                />
              )}
              {step === 3 && (
                <Step3AssistedReview
                  title={formData.title}
                  notes={formData.fullDescription}
                  materials={materials.map((m) => ({
                    id: m.id,
                    name: m.file.name,
                    kind: m.kind,
                  }))}
                  confirmed={confirmed}
                  onConfirmChange={setConfirmed}
                />
              )}
            </>
          ) : (
            <>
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
                  errorMessage={error}
                />
              )}

              {step === 4 && (
                <Step4PricingCategory
                  category={formData.category}
                  associatedProgram={formData.associatedProgram}
                  pricingType={formData.pricingType}
                  price={formData.price}
                  currency={formData.currency}
                  enrollmentMode={formData.enrollmentMode}
                  onChange={handleFieldChange}
                />
              )}

              {step === 5 && (
                <Step5MediaSeo
                  thumbnail={thumbnail}
                  onThumbnailChange={(f) => {
                    setThumbnail(f);
                    if (f) setError(null);
                  }}
                  seoTitle={formData.seoTitle}
                  seoKeywords={formData.seoKeywords}
                  seoDescription={formData.seoDescription}
                  onChange={handleFieldChange}
                  errorMessage={error}
                  hideSeo={isSimpleMode}
                />
              )}

              {step === 6 && (
                <Step6ReviewSubmit
                  method={formData.method}
                  programType={formData.programType}
                  title={formData.title}
                  thumbnail={thumbnail}
                  confirmed={confirmed}
                  onConfirmChange={setConfirmed}
                />
              )}
            </>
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

          {error && (
            <p className="text-[11px] text-[#B3261E] font-semibold flex-1 text-right">
              {error}
            </p>
          )}

          {step < totalSteps ? (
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
              disabled={submitting || !confirmed || (!isAssisted && !thumbnail)}
              className="px-6 py-2.5 bg-[#30402C] hover:bg-[#42563A] dark:bg-[#3D5237] dark:hover:bg-[#4E6847] text-white font-bold text-xs rounded-xl transition-colors disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shadow-xs"
              onClick={handleSubmit}
            >
              {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {submitting
                ? t("courseCreation.creating")
                : isAssisted
                ? t("courseCreation.submitMaterials")
                : t("courseCreation.submitCourse")}
            </button>
          )}
        </div>
      </div>
    </ModalPortal>
  );
}
