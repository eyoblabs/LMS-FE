"use client";

import React from "react";
import { TeacherModal, teacherModalContent } from "@/data/data";
import { ModalPortal } from "@/components/ui/modal";
import { useI18n } from "@/i18n";

interface TeacherModalsProps {
  modal: TeacherModal;
  wizardStep: number;
  onClose: () => void;
  onSelectSelfService: () => void;
  onSelectAssisted: () => void;
  onWizardNext: () => void;
}

export const TeacherModals = ({
  modal,
  wizardStep,
  onClose,
  onSelectSelfService,
  onSelectAssisted,
  onWizardNext,
}: TeacherModalsProps) => {
  const { t } = useI18n();

  if (!modal) return null;

  if (modal === "create") {
    return (
      <ModalPortal onClose={onClose}>
        <div className="bg-white dark:bg-[#151C12] border border-transparent dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] rounded-2xl p-8 max-w-2xl w-full relative shadow-2xl">
          <button type="button" className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xl font-bold cursor-pointer" onClick={onClose}>×</button>
          <span className="text-xs font-bold text-[#66705B] dark:text-[#A3C982] uppercase block">{t("teacherModals.createCourseTitle")}</span>
          <h2 className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0] mt-1 mb-2">{t("teacherModals.howToPublish")}</h2>
          <p className="text-xs text-[#70736A] dark:text-[#9CA3AF] mb-6">{t("teacherModals.choosePath")}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button type="button" className="p-5 border border-[#E2E4D9] dark:border-[#2A3624] rounded-xl text-left hover:border-[#809B61] dark:hover:border-[#4E6847] bg-[#FBFBF5] dark:bg-[#182015] transition-colors cursor-pointer" onClick={onSelectSelfService}>
              <span className="w-9 h-9 rounded-lg bg-[#E6ECD9] dark:bg-[#253220] text-[#4F6B37] dark:text-[#A3C982] flex items-center justify-center text-lg mb-3">✎</span>
              <b className="font-bricolage text-base text-[#292907] dark:text-[#F8F7F0] block">{t("teacherModals.selfServiceTitle")}</b>
              <p className="text-xs text-[#73766D] dark:text-[#9CA3AF] mt-1 mb-4">{t("teacherModals.selfServiceDesc")}</p>
              <i className="text-xs font-bold text-[#536E3C] dark:text-[#A3C982] not-italic">{t("teacherModals.startBuilding")}</i>
            </button>
            <button type="button" className="p-5 border border-[#E2E4D9] dark:border-[#2A3624] rounded-xl text-left hover:border-[#809B61] dark:hover:border-[#4E6847] bg-[#FBFBF5] dark:bg-[#182015] transition-colors cursor-pointer" onClick={onSelectAssisted}>
              <span className="w-9 h-9 rounded-lg bg-[#E6ECD9] dark:bg-[#253220] text-[#4F6B37] dark:text-[#A3C982] flex items-center justify-center text-lg mb-3">♧</span>
              <b className="font-bricolage text-base text-[#292907] dark:text-[#F8F7F0] block">{t("teacherModals.assistedTitle")}</b>
              <p className="text-xs text-[#73766D] dark:text-[#9CA3AF] mt-1 mb-4">{t("teacherModals.assistedDesc")}</p>
              <i className="text-xs font-bold text-[#536E3C] dark:text-[#A3C982] not-italic">{t("teacherModals.submitMaterials")}</i>
            </button>
          </div>
        </div>
      </ModalPortal>
    );
  }

  if (modal === "submit") {
    return (
      <ModalPortal onClose={onClose}>
        <div className="bg-white dark:bg-[#151C12] border border-transparent dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] rounded-2xl p-8 max-w-lg w-full relative shadow-2xl">
          <button type="button" className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-xl font-bold cursor-pointer" onClick={onClose}>×</button>
          <div className="flex justify-between text-xs text-[#768070] dark:text-[#A3C982] mb-2 font-semibold">
            <span>{t("teacherModals.assistedPublishingTitle")}</span>
            <b>{t("teacherModals.stepOf", { step: wizardStep || 1 })}</b>
          </div>
          <h2 className="text-2xl font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0] mb-1">{wizardStep === 2 ? t("teacherModals.addFiles") : t("teacherModals.sendMaterials")}</h2>
          <p className="text-xs text-[#73766D] dark:text-[#9CA3AF] mb-6">{wizardStep === 2 ? t("teacherModals.uploadDescription") : t("teacherModals.sendDescription")}</p>
          {wizardStep === 2 ? (
            <div className="border-2 border-dashed border-[#A8B497] dark:border-[#2A3624] bg-[#F6F8EF] dark:bg-[#1A2217] rounded-xl p-8 text-center mb-6">
              <span className="text-3xl text-[#67834B] dark:text-[#A3C982] block mb-2">⇧</span>
              <b className="text-xs font-bold text-[#425537] dark:text-[#F8F7F0] block">{t("teacherModals.dropFiles")}</b>
              <small className="text-[10px] text-[#7C8076] dark:text-[#9CA3AF]">{t("teacherModals.fileHint")}</small>
            </div>
          ) : (
            <div className="space-y-4 mb-6">
              <label className="block text-xs font-bold text-[#292907] dark:text-[#F8F7F0]">{t("teacherModals.courseTitle")}<input type="text" defaultValue={t("teacherModals.courseTitleDefault")} className="w-full mt-1.5 p-2.5 bg-white dark:bg-[#1E261B] border border-[#DCDED2] dark:border-[#2A3624] rounded-lg text-xs font-normal text-[#292907] dark:text-[#F8F7F0]" /></label>
              <label className="block text-xs font-bold text-[#292907] dark:text-[#F8F7F0]">{t("teacherModals.publishingNotes")}<textarea defaultValue={t("teacherModals.publishingNotesDefault")} className="w-full mt-1.5 p-2.5 bg-white dark:bg-[#1E261B] border border-[#DCDED2] dark:border-[#2A3624] rounded-lg text-xs font-normal text-[#292907] dark:text-[#F8F7F0] h-24 resize-none" /></label>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <button type="button" className="px-4 py-2 border border-[#D8D8CC] dark:border-[#2A3624] text-[#38452E] dark:text-[#D1D5DB] font-bold text-xs rounded-lg hover:bg-gray-50 dark:hover:bg-[#1E261B] transition-colors cursor-pointer" onClick={onClose}>{t("teacherModals.cancel")}</button>
            <button type="button" className="px-4 py-2 bg-[#30402C] hover:bg-[#42563A] dark:bg-[#3D5237] dark:hover:bg-[#4E6847] text-white font-bold text-xs rounded-lg transition-colors cursor-pointer" onClick={onWizardNext}>{wizardStep === 2 ? t("teacherModals.submitForReview") : t("teacherModals.continue")} →</button>
          </div>
        </div>
      </ModalPortal>
    );
  }

  /* RESCHEDULE LIVE CLASS MODAL MATCHING FIGMA SCREENSHOT 1 */
  if (modal === "reschedule") {
    return (
      <ModalPortal onClose={onClose}>
        <div className="bg-white dark:bg-[#151C12] border border-transparent dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] rounded-2xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-[#E8E6DC] dark:border-[#2A3624]">
            <h2 className="text-xl font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0]">{t("teacherModals.rescheduleTitle")}</h2>
            <button
              type="button"
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-2xl leading-none font-light cursor-pointer"
              onClick={onClose}
            >
              ×
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#292907] dark:text-[#F8F7F0] mb-1.5">{t("teacherModals.newDate")}</label>
                <div className="relative">
                  <input
                    type="date"
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-[#1E261B] border border-[#DCDED2] dark:border-[#2A3624] rounded-lg text-xs text-[#292907] dark:text-[#F8F7F0] focus:outline-none focus:border-[#30402C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#292907] dark:text-[#F8F7F0] mb-1.5">{t("teacherModals.newTime")}</label>
                <div className="relative">
                  <input
                    type="time"
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-[#1E261B] border border-[#DCDED2] dark:border-[#2A3624] rounded-lg text-xs text-[#292907] dark:text-[#F8F7F0] focus:outline-none focus:border-[#30402C]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#292907] dark:text-[#F8F7F0] mb-1.5">
                {t("teacherModals.reasonLabel")}
              </label>
              <textarea
                placeholder={t("teacherModals.reasonPlaceholder")}
                className="w-full px-3.5 py-2.5 bg-white dark:bg-[#1E261B] border border-[#DCDED2] dark:border-[#2A3624] rounded-lg text-xs text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397] dark:placeholder-[#6B7280] h-28 resize-none focus:outline-none focus:border-[#30402C]"
              />
            </div>
          </div>

          <div className="flex justify-end items-center gap-3 pt-4 border-t border-[#E8E6DC] dark:border-[#2A3624]">
            <button
              type="button"
              className="px-5 py-2.5 border border-[#D8D8CC] dark:border-[#2A3624] text-[#38452E] dark:text-[#D1D5DB] font-bold text-xs rounded-lg hover:bg-gray-50 dark:hover:bg-[#1E261B] transition-colors cursor-pointer"
              onClick={onClose}
            >
              {t("teacherModals.cancel")}
            </button>
            <button
              type="button"
              className="px-5 py-2.5 bg-[#30402C] hover:bg-[#42563A] dark:bg-[#3D5237] dark:hover:bg-[#4E6847] text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
              onClick={onClose}
            >
              {t("teacherModals.confirmReschedule")}
            </button>
          </div>
        </div>
      </ModalPortal>
    );
  }

  // State modals (success, permission, offline, error)
  const content = teacherModalContent[modal];
  if (!content) return null;
  const icons: Record<string, string> = { success: "✓", error: "!", offline: "◌", permission: "⌁" };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white dark:bg-[#151C12] border border-transparent dark:border-[#2A3624] text-[#292907] dark:text-[#F8F7F0] rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl">
        <div className="w-12 h-12 rounded-full bg-[#E4ECD8] dark:bg-[#253220] text-[#567440] dark:text-[#A3C982] font-bold text-2xl flex items-center justify-center mx-auto mb-4">{icons[modal]}</div>
        <h2 className="text-xl font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0] mb-2">{content[0]}</h2>
        <p className="text-xs text-[#73766D] dark:text-[#9CA3AF] mb-6">{content[1]}</p>
        <div className="flex justify-center gap-2">
          <button type="button" className="px-4 py-2 border border-[#D8D8CC] dark:border-[#2A3624] text-[#38452E] dark:text-[#D1D5DB] font-bold text-xs rounded-lg hover:bg-gray-50 dark:hover:bg-[#1E261B] transition-colors cursor-pointer" onClick={onClose}>{t("teacherModals.cancel")}</button>
          <button type="button" className="px-4 py-2 bg-[#30402C] hover:bg-[#42563A] dark:bg-[#3D5237] dark:hover:bg-[#4E6847] text-white font-bold text-xs rounded-lg transition-colors cursor-pointer" onClick={onClose}>{content[2]}</button>
        </div>
      </div>
    </ModalPortal>
  );
};
