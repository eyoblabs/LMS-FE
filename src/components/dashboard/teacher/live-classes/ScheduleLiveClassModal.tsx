"use client";

import React, { useState } from "react";
import { X, Loader2, AlertTriangle } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { useI18n } from "@/i18n";
import { Course } from "@/types/teacher";

interface ScheduleLiveClassModalProps {
  courses: Course[];
  creating: boolean;
  onClose: () => void;
  onSubmit: (data: { courseId: string; title: string; scheduledAt: string }) => Promise<void>;
}

export function ScheduleLiveClassModal({
  courses,
  creating,
  onClose,
  onSubmit,
}: ScheduleLiveClassModalProps) {
  const [courseId, setCourseId] = useState("");
  const [title, setTitle] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const { t } = useI18n();

  const handleCreate = () => {
    if (!courseId || !title.trim()) return;
    onSubmit({ courseId, title: title.trim(), scheduledAt });
  };

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white dark:bg-[#182015] rounded-2xl shadow-2xl border border-[#E0E2D7] dark:border-[#2A3624] w-full max-w-lg overflow-hidden animate-scaleUp max-h-[90vh] flex flex-col text-[#292907] dark:text-[#F8F7F0]">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-[#EFEEE7] dark:border-[#2A3624] flex items-center justify-between shrink-0">
          <h2 className="text-xl font-bold font-bricolage text-[#292907] dark:text-[#F8F7F0]">{t("liveClasses.scheduleCta")}</h2>
          <button
            type="button"
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] dark:hover:text-[#F8F7F0] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form Content */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          <div>
            <label className="block text-xs font-bold text-[#38452E] dark:text-[#A1B898] mb-1.5">{t("liveClasses.course")}</label>
            <select
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] dark:border-[#2A3624] rounded-xl text-xs bg-[#FCFCFA] dark:bg-[#1E261B] text-[#292907] dark:text-[#F8F7F0] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
            >
              <option value="">{t("liveClasses.selectCourse")}</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#38452E] dark:text-[#A1B898] mb-1.5">{t("liveClasses.sessionTitle")}</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t("liveClasses.sessionTitlePlaceholder")}
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] dark:border-[#2A3624] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA] dark:bg-[#1E261B] text-[#292907] dark:text-[#F8F7F0] placeholder-[#A1A397]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#38452E] dark:text-[#A1B898] mb-1.5">{t("liveClasses.date")}</label>
              <input
                type="date"
                value={scheduledAt ? scheduledAt.split("T")[0] : ""}
                onChange={(e) => {
                  const dateVal = e.target.value;
                  const timeVal =
                    scheduledAt && scheduledAt.includes("T")
                      ? scheduledAt.split("T")[1]
                      : "10:00";
                  setScheduledAt(`${dateVal}T${timeVal}`);
                }}
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] dark:border-[#2A3624] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA] dark:bg-[#1E261B] text-[#292907] dark:text-[#F8F7F0]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#38452E] dark:text-[#A1B898] mb-1.5">{t("liveClasses.time")}</label>
              <input
                type="time"
                value={
                  scheduledAt && scheduledAt.includes("T")
                    ? scheduledAt.split("T")[1]
                    : ""
                }
                onChange={(e) => {
                  const dateVal =
                    scheduledAt && scheduledAt.includes("T")
                      ? scheduledAt.split("T")[0]
                      : new Date().toISOString().split("T")[0];
                  setScheduledAt(`${dateVal}T${e.target.value}`);
                }}
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] dark:border-[#2A3624] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA] dark:bg-[#1E261B] text-[#292907] dark:text-[#F8F7F0]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#38452E] dark:text-[#A1B898] mb-1.5">
                {t("liveClasses.durationMinutes")}
              </label>
              <input
                type="number"
                defaultValue={90}
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] dark:border-[#2A3624] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA] dark:bg-[#1E261B] text-[#292907] dark:text-[#F8F7F0]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#38452E] dark:text-[#A1B898] mb-1.5">{t("liveClasses.module")}</label>
              <select
                defaultValue="Module 3"
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] dark:border-[#2A3624] rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#30402C] bg-[#FCFCFA] dark:bg-[#1E261B] text-[#292907] dark:text-[#F8F7F0]"
              >
                <option value="Module 1">{t("liveClasses.moduleOption", { n: 1 })}</option>
                <option value="Module 2">{t("liveClasses.moduleOption", { n: 2 })}</option>
                <option value="Module 3">{t("liveClasses.moduleOption", { n: 3 })}</option>
                <option value="Module 4">{t("liveClasses.moduleOption", { n: 4 })}</option>
                <option value="Module 5">{t("liveClasses.moduleOption", { n: 5 })}</option>
                <option value="Module 6">{t("liveClasses.moduleOption", { n: 6 })}</option>
              </select>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-[#38452E] dark:text-[#A1B898] cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 rounded accent-[#30402C] cursor-pointer"
              />
              {t("liveClasses.enableRecording")}
            </label>
            <label className="flex items-center gap-2.5 text-xs font-semibold text-[#38452E] dark:text-[#A1B898] cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 rounded accent-[#30402C] cursor-pointer"
              />
              {t("liveClasses.allowMic")}
            </label>
            <label className="flex items-center gap-2.5 text-xs font-semibold text-[#38452E] dark:text-[#A1B898] cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded accent-[#30402C] cursor-pointer"
              />
              {t("liveClasses.allowScreenShare")}
            </label>
          </div>

          {/* Yellow Notice Card */}
          <div className="bg-[#FDF6E2] dark:bg-[#2A2312] border border-[#F5E4B3] dark:border-[#4A3D1E] rounded-2xl p-6 relative overflow-hidden flex flex-col items-center text-center space-y-3 mt-4">
            <span className="text-[10px] font-bold text-[#A67C1E] dark:text-[#D9A441] uppercase tracking-wider absolute top-4 right-4">
              {t("liveClasses.approvalRequired")}
            </span>
            <div className="pt-2">
              <AlertTriangle className="w-24 h-24 text-[#D9A441] stroke-[1.5] mx-auto" />
            </div>
            <p className="text-xs font-medium text-[#6B5526] dark:text-[#E6C677] max-w-sm leading-relaxed">
              {t("liveClasses.approvalNote")}
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#FAFAF6] dark:bg-[#1E261B] border-t border-[#EFEEE7] dark:border-[#2A3624] flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            className="px-5 py-2.5 border border-[#D8D8CC] dark:border-[#2A3624] text-[#38452E] dark:text-[#F8F7F0] font-bold text-xs rounded-xl hover:bg-gray-100 dark:hover:bg-[#273422] transition-colors cursor-pointer"
            onClick={onClose}
          >
            {t("liveClasses.cancel")}
          </button>
          <button
            type="button"
            className="px-5 py-2.5 bg-[#30402C] text-white text-xs font-bold rounded-xl hover:bg-[#42563A] transition-colors disabled:opacity-50 flex items-center gap-1.5 shadow-xs cursor-pointer"
            disabled={creating || !courseId || !title.trim()}
            onClick={handleCreate}
          >
            {creating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
            {creating ? t("liveClasses.requesting") : t("liveClasses.requestApproval")}
          </button>
        </div>
      </div>
    </ModalPortal>
  );
}
