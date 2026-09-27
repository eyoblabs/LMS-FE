"use client";

import React from "react";
import { X, CalendarDays, Edit3, ShieldAlert, Users, Flame, Globe } from "lucide-react";
import { AcademicCalendarEvent } from "@/types/admin/calendar";
import { useI18n } from "@/i18n";
import {
  ADMIN_CALENDAR_EVENT_TYPE_KEY,
  ADMIN_CALENDAR_PRIORITY_KEY,
  ADMIN_CALENDAR_SCOPE_KEY,
  ADMIN_CALENDAR_SEMESTER_KEY,
} from "./calendarEventKeys";

interface AcademicCalendarDrawerProps {
  event: AcademicCalendarEvent | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (e: AcademicCalendarEvent) => void;
}

export function AcademicCalendarDrawer({ event, isOpen, onClose, onEdit }: AcademicCalendarDrawerProps) {
  const { t } = useI18n();

  if (!isOpen || !event) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-manrope">
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-md transition-opacity"
        style={{ backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
        onClick={onClose}
      />
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-[#1A2217] border-l border-[#EBE8DC] dark:border-[#2C3826] shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
          <div className="p-6 border-b border-[#EBE8DC] dark:border-[#2C3826] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#EAE6DC] dark:bg-[#253320] flex items-center justify-center text-[#30402C] dark:text-[#A9DEA5]">
                <CalendarDays className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
                  {t("adminAcademicCalendar.drawerTitle")}
                </h3>
                <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">{event.academicYear}</p>
              </div>
            </div>
            <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 flex-1 overflow-y-auto space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2E1B] dark:text-[#A9DEA5]">
                  {t(ADMIN_CALENDAR_EVENT_TYPE_KEY[event.eventType])}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400">
                  {t(ADMIN_CALENDAR_SEMESTER_KEY[event.semester])}
                </span>
              </div>
              <h4 className="text-lg font-bold text-[#1E281C] dark:text-[#ECE9DD] font-bricolage">{event.title}</h4>
              <p className="text-sm font-semibold text-[#40572D] dark:text-[#A9DEA5] mt-0.5">{event.titleAmharic}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#202A1C] border border-[#EBE8DC] dark:border-[#2C3826]">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7A8272] dark:text-[#9DA694] mb-1">
                  <Globe className="w-3.5 h-3.5 text-[#30402C] dark:text-[#A9DEA5]" />
                  <span>{t("adminAcademicCalendar.ethiopianDate")}</span>
                </div>
                <div className="text-sm font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">{event.ethiopianStartDate}</div>
                {event.ethiopianEndDate && <p className="text-[11px] text-[#7A8272] mt-0.5">{t("adminAcademicCalendar.through", { date: event.ethiopianEndDate })}</p>}
              </div>

              <div className="p-3.5 rounded-2xl bg-[#FAF9F5] dark:bg-[#202A1C] border border-[#EBE8DC] dark:border-[#2C3826]">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7A8272] dark:text-[#9DA694] mb-1">
                  <CalendarDays className="w-3.5 h-3.5 text-brand-gold" />
                  <span>{t("adminAcademicCalendar.gregorianDate")}</span>
                </div>
                <div className="text-sm font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">{event.startDate}</div>
                {event.endDate && <p className="text-[11px] text-[#7A8272] mt-0.5">{t("adminAcademicCalendar.through", { date: event.endDate })}</p>}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#202A1C] border border-[#EBE8DC] dark:border-[#2C3826] space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A8272] dark:text-[#9DA694]">{t("adminAcademicCalendar.descriptionDirective")}</span>
              <p className="text-xs text-[#1E281C] dark:text-[#ECE9DD] leading-relaxed">{event.description || t("adminAcademicCalendar.noInstructions")}</p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs">
                <Users className="w-4 h-4 text-[#30402C] dark:text-[#A9DEA5]" />
                <span className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">{t("adminAcademicCalendar.applicableScope", { scope: t(ADMIN_CALENDAR_SCOPE_KEY[event.scope]) })}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <ShieldAlert className="w-4 h-4 text-brand-gold" />
                <span className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">{t("adminAcademicCalendar.schedulingPriority", { priority: t(ADMIN_CALENDAR_PRIORITY_KEY[event.priority]) })}</span>
              </div>
              {event.isPublicHoliday && (
                <div className="flex items-center gap-2 text-xs">
                  <Flame className="w-4 h-4 text-[#C27A23]" />
                  <span className="font-semibold text-[#C27A23]">{t("adminAcademicCalendar.publicFeastNotice")}</span>
                </div>
              )}
            </div>
          </div>

          <div className="p-4 border-t border-[#EBE8DC] dark:border-[#2C3826] bg-[#FAF9F5] dark:bg-[#161D13] flex items-center justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-semibold text-[#7A8272] hover:text-[#1E281C] cursor-pointer">{t("adminCommon.close")}</button>
            <button type="button" onClick={() => { onClose(); onEdit(event); }} className="px-4 py-2 bg-[#30402C] hover:bg-[#3D5238] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer">
              <Edit3 className="w-3.5 h-3.5" /> {t("adminAcademicCalendar.editMilestone")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
