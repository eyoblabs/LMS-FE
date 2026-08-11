"use client";

import React from "react";
import { TeacherModal, teacherModalContent } from "@/data/data";

interface TeacherModalsProps {
  modal: TeacherModal;
  wizardStep: number;
  onClose: () => void;
  onSelectSelfService: () => void;
  onSelectAssisted: () => void;
  onWizardNext: () => void;
}

export function TeacherModals({
  modal,
  wizardStep,
  onClose,
  onSelectSelfService,
  onSelectAssisted,
  onWizardNext,
}: TeacherModalsProps) {
  if (!modal) return null;

  if (modal === "create") {
    return (
      <div className="fixed inset-0 bg-black/50 z-[120] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-2xl w-full relative shadow-2xl">
          <button type="button" className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 text-xl font-bold" onClick={onClose}>×</button>
          <span className="text-xs font-bold text-[#66705B] uppercase block">CREATE A COURSE</span>
          <h2 className="text-2xl font-bold font-bricolage text-[#292907] mt-1 mb-2">How would you like to publish?</h2>
          <p className="text-xs text-[#70736A] mb-6">Choose the path that fits your materials.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button type="button" className="p-5 border border-[#E2E4D9] rounded-xl text-left hover:border-[#809B61] bg-[#FBFBF5]" onClick={onSelectSelfService}>
              <span className="w-9 h-9 rounded-lg bg-[#E6ECD9] text-[#4F6B37] flex items-center justify-center text-lg mb-3">✎</span>
              <b className="font-bricolage text-base text-[#292907] block">Self-service publishing</b>
              <p className="text-xs text-[#73766D] mt-1 mb-4">Build your course, add lessons, assessments, and a schedule yourself.</p>
              <i className="text-xs font-bold text-[#536E3C] not-italic">Start building →</i>
            </button>
            <button type="button" className="p-5 border border-[#E2E4D9] rounded-xl text-left hover:border-[#809B61] bg-[#FBFBF5]" onClick={onSelectAssisted}>
              <span className="w-9 h-9 rounded-lg bg-[#E6ECD9] text-[#4F6B37] flex items-center justify-center text-lg mb-3">♧</span>
              <b className="font-bricolage text-base text-[#292907] block">Assisted publishing</b>
              <p className="text-xs text-[#73766D] mt-1 mb-4">Send files and guidance to the Gemgami team for setup and publication.</p>
              <i className="text-xs font-bold text-[#536E3C] not-italic">Submit materials →</i>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (modal === "submit") {
    return (
      <div className="fixed inset-0 bg-black/50 z-[120] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-lg w-full relative shadow-2xl">
          <button type="button" className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 text-xl font-bold cursor-pointer" onClick={onClose}>×</button>
          <div className="flex justify-between text-xs text-[#768070] mb-2 font-semibold">
            <span>ASSISTED PUBLISHING</span>
            <b>Step {wizardStep || 1} of 3</b>
          </div>
          <h2 className="text-2xl font-bold font-bricolage text-[#292907] mb-1">{wizardStep === 2 ? "Add your course files" : "Send materials to Gemgami"}</h2>
          <p className="text-xs text-[#73766D] mb-6">{wizardStep === 2 ? "Upload documents, recordings, manuscripts, or a course outline." : "Tell the review team what you're teaching."}</p>
          {wizardStep === 2 ? (
            <div className="border-2 border-dashed border-[#A8B497] bg-[#F6F8EF] rounded-xl p-8 text-center mb-6">
              <span className="text-3xl text-[#67834B] block mb-2">⇧</span>
              <b className="text-xs font-bold text-[#425537] block">Drop your files here or browse</b>
              <small className="text-[10px] text-[#7C8076]">PDF, Word, MP4, MP3, images · max 2 GB</small>
            </div>
          ) : (
            <div className="space-y-4 mb-6">
              <label className="block text-xs font-bold text-[#292907]">Course title<input type="text" defaultValue="The Book of Psalms" className="w-full mt-1.5 p-2.5 bg-white border border-[#DCDED2] rounded-lg text-xs font-normal" /></label>
              <label className="block text-xs font-bold text-[#292907]">Publishing notes<textarea defaultValue="Please structure this as a 12-week guided program." className="w-full mt-1.5 p-2.5 bg-white border border-[#DCDED2] rounded-lg text-xs font-normal h-24 resize-none" /></label>
            </div>
          )}
          <div className="flex justify-end gap-2">
            <button type="button" className="px-4 py-2 border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg cursor-pointer" onClick={onClose}>Cancel</button>
            <button type="button" className="px-4 py-2 bg-[#30402C] text-white font-bold text-xs rounded-lg cursor-pointer" onClick={onWizardNext}>{wizardStep === 2 ? "Submit for review" : "Continue"} →</button>
          </div>
        </div>
      </div>
    );
  }

  /* RESCHEDULE LIVE CLASS MODAL MATCHING FIGMA SCREENSHOT 1 */
  if (modal === "reschedule") {
    return (
      <div className="fixed inset-0 bg-black/50 z-[120] flex items-center justify-center p-4 animate-fadeIn">
        <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-[#E8E6DC]">
            <h2 className="text-xl font-bold font-bricolage text-[#292907]">Reschedule Live Class</h2>
            <button
              type="button"
              className="text-gray-400 hover:text-gray-600 text-2xl leading-none font-light cursor-pointer"
              onClick={onClose}
            >
              ×
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#292907] mb-1.5">New date</label>
                <div className="relative">
                  <input
                    type="date"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DCDED2] rounded-lg text-xs text-[#292907] focus:outline-none focus:border-[#30402C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#292907] mb-1.5">New time</label>
                <div className="relative">
                  <input
                    type="time"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DCDED2] rounded-lg text-xs text-[#292907] focus:outline-none focus:border-[#30402C]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#292907] mb-1.5">
                Reason for rescheduling
              </label>
              <textarea
                placeholder="Let students know why the session moved"
                className="w-full px-3.5 py-2.5 bg-white border border-[#DCDED2] rounded-lg text-xs text-[#292907] placeholder-[#A1A397] h-28 resize-none focus:outline-none focus:border-[#30402C]"
              />
            </div>
          </div>

          <div className="flex justify-end items-center gap-3 pt-4 border-t border-[#E8E6DC]">
            <button
              type="button"
              className="px-5 py-2.5 border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="button"
              className="px-5 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
              onClick={onClose}
            >
              Confirm Reschedule
            </button>
          </div>
        </div>
      </div>
    );
  }

  // State modals (success, permission, offline, error)
  const content = teacherModalContent[modal];
  if (!content) return null;
  const icons: Record<string, string> = { success: "✓", error: "!", offline: "◌", permission: "⌁" };

  return (
    <div className="fixed inset-0 bg-black/50 z-[120] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl">
        <div className="w-12 h-12 rounded-full bg-[#E4ECD8] text-[#567440] font-bold text-2xl flex items-center justify-center mx-auto mb-4">{icons[modal]}</div>
        <h2 className="text-xl font-bold font-bricolage text-[#292907] mb-2">{content[0]}</h2>
        <p className="text-xs text-[#73766D] mb-6">{content[1]}</p>
        <div className="flex justify-center gap-2">
          <button type="button" className="px-4 py-2 border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg" onClick={onClose}>Cancel</button>
          <button type="button" className="px-4 py-2 bg-[#30402C] text-white font-bold text-xs rounded-lg" onClick={onClose}>{content[2]}</button>
        </div>
      </div>
    </div>
  );
}
