"use client";

import React from "react";
import { X, BookOpen, Users, Calendar, Hash, Edit3, Award, Clock } from "lucide-react";
import { AcademicCourseType } from "@/types/admin/courseType";

interface CourseTypeDetailDrawerProps {
  courseType: AcademicCourseType | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (t: AcademicCourseType) => void;
}

export function CourseTypeDetailDrawer({ courseType, isOpen, onClose, onEdit }: CourseTypeDetailDrawerProps) {
  if (!isOpen || !courseType) return null;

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
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center font-bricolage font-bold text-white shadow-xs"
                style={{ backgroundColor: courseType.color || "#30402C" }}
              >
                {courseType.deliveryMode.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="text-base font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
                  Modality Profile
                </h3>
                <p className="text-xs text-[#7A8272] dark:text-[#9DA694] font-mono">{courseType.code}</p>
              </div>
            </div>
            <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 flex-1 overflow-y-auto space-y-6">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A8272] dark:text-[#9DA694]">Format</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2E1B] dark:text-[#A9DEA5]">
                  {courseType.deliveryMode}
                </span>
              </div>
              <h4 className="text-lg font-bold text-[#1E281C] dark:text-[#ECE9DD] font-bricolage">{courseType.name}</h4>
              <p className="text-sm font-semibold text-[#40572D] dark:text-[#A9DEA5] mt-0.5">{courseType.nameAmharic}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF9F5] dark:bg-[#202A1C] border border-[#EBE8DC] dark:border-[#2C3826] space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A8272] dark:text-[#9DA694]">Pedagogy & Delivery</span>
              <p className="text-xs text-[#1E281C] dark:text-[#ECE9DD] leading-relaxed">{courseType.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#202A1C] border border-[#EBE8DC] dark:border-[#2C3826] shadow-2xs">
                <div className="flex items-center gap-2 text-[#D9A441] mb-1">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-xs font-bold text-[#7A8272] dark:text-[#9DA694]">Courses</span>
                </div>
                <div className="text-xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">{courseType.courseCount}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#202A1C] border border-[#EBE8DC] dark:border-[#2C3826] shadow-2xs">
                <div className="flex items-center gap-2 text-[#40572D] dark:text-[#A9DEA5] mb-1">
                  <Users className="w-4 h-4" />
                  <span className="text-xs font-bold text-[#7A8272] dark:text-[#9DA694]">Enrolled</span>
                </div>
                <div className="text-xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">{courseType.studentCount}</div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs">
                <Award className={`w-4 h-4 ${courseType.hasCertificate ? "text-[#D9A441]" : "text-gray-400"}`} />
                <span className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
                  {courseType.hasCertificate ? "Accredited Certificate Issued Upon Completion" : "Certificate Not Included"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Clock className={`w-4 h-4 ${courseType.hasAttendance ? "text-[#40572D]" : "text-gray-400"}`} />
                <span className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
                  {courseType.hasAttendance ? "Strict Attendance Monitoring Enforced" : "Self-Monitored Attendance"}
                </span>
              </div>
            </div>

            <div className="text-xs text-[#7A8272] dark:text-[#9DA694] space-y-2 pt-2 border-t border-[#F0EFEA] dark:border-[#2C3826]">
              <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5" /><span>Created: {courseType.createdAt}</span></div>
              <div className="flex items-center gap-2"><Hash className="w-3.5 h-3.5" /><span>Updated: {courseType.updatedAt}</span></div>
            </div>
          </div>

          <div className="p-4 border-t border-[#EBE8DC] dark:border-[#2C3826] bg-[#FAF9F5] dark:bg-[#161D13] flex items-center justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-semibold text-[#7A8272] hover:text-[#1E281C] cursor-pointer">Close</button>
            <button type="button" onClick={() => { onClose(); onEdit(courseType); }} className="px-4 py-2 bg-[#30402C] hover:bg-[#3D5238] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer">
              <Edit3 className="w-3.5 h-3.5" /> Edit Modality
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
