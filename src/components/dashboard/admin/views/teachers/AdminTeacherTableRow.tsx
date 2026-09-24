"use client";

import React from "react";
import { AdminTeacherUser } from "@/types/admin/teacher";
import { CheckCircle2, ShieldCheck, Clock } from "lucide-react";
import { AdminUserAvatar } from "../../ui/AdminUserAvatar";

interface AdminTeacherTableRowProps {
  teacher: AdminTeacherUser;
  onManage: (teacher: AdminTeacherUser) => void;
}

export function AdminTeacherTableRow({ teacher, onManage }: AdminTeacherTableRowProps) {
  const fullName = teacher.name?.trim() || `${teacher.firstName} ${teacher.lastName}`.trim() || teacher.email.split("@")[0];
  const initials = fullName.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "TR";
  const joinedDate = new Date(teacher.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const subjects = teacher.subjectsTaught?.length ? teacher.subjectsTaught : ["General"];

  return (
    <tr className="hover:bg-[#FAF9F5] dark:hover:bg-[#1E2519] transition-colors border-b border-[#F0EFEA] dark:border-[#2A3424]">
      {/* Name, Ordination Title & Email */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <AdminUserAvatar
            src={teacher.profilePicture}
            role="teacher"
            name={fullName}
            initials={initials}
            size="sm"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              {teacher.ordinationTitle && (
                <span className="text-[10px] font-bold px-1.5 py-0.2 bg-[#F1ECE0] dark:bg-[#342D21] text-[#916A19] dark:text-[#E4BA60] rounded">
                  {teacher.ordinationTitle}
                </span>
              )}
              <p className="font-semibold text-[#1E281C] dark:text-[#ECE9DD] truncate leading-tight">
                {fullName}
              </p>
            </div>
            <p className="text-[11px] text-[#7A8272] dark:text-[#9DA694] truncate">{teacher.email}</p>
          </div>
        </div>
      </td>

      {/* Phone / Contact */}
      <td className="px-5 py-3.5 text-[#424A3B] dark:text-[#CAD3C0]">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-xs">{teacher.phone || "—"}</span>
          {teacher.isPhoneVerified && (
            <span title="Phone verified">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#304831] dark:text-[#5F8C49] shrink-0" />
            </span>
          )}
        </div>
      </td>

      {/* Subjects / Specialization */}
      <td className="px-5 py-3.5">
        <div className="flex flex-wrap gap-1 max-w-[180px]">
          {subjects.slice(0, 2).map((s, idx) => (
            <span key={idx} className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F1EFE8] dark:bg-[#2A3424] text-[#34442E] dark:text-[#C5CCBD] truncate">
              {s}
            </span>
          ))}
          {subjects.length > 2 && (
            <span className="text-[10px] text-[#7A8272] dark:text-[#9DA694] self-center">
              +{subjects.length - 2}
            </span>
          )}
        </div>
      </td>

      {/* Approval & Account Status */}
      <td className="px-5 py-3.5">
        <div className="flex flex-col gap-1 items-start">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
            teacher.isApprovedTeacher
              ? "bg-[#E6F3E6] dark:bg-[#20391F] text-[#285E2B] dark:text-[#94E098]"
              : "bg-[#FEF5E7] dark:bg-[#3D321E] text-[#B87A14] dark:text-[#F3CA7E]"
          }`}>
            {teacher.isApprovedTeacher ? <ShieldCheck className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
            {teacher.isApprovedTeacher ? "Approved" : "Pending"}
          </span>
          <span className={`inline-block px-2 py-0.2 rounded-full text-[9px] font-bold ${
            teacher.isActive
              ? "text-[#4B6E47] dark:text-[#A7DBA4]"
              : "text-[#B93838] dark:text-[#F3A0A0]"
          }`}>
            {teacher.isActive ? "Active" : "Suspended"}
          </span>
        </div>
      </td>

      {/* Joined Date */}
      <td className="px-5 py-3.5 text-[#636C5D] dark:text-[#9DA694] whitespace-nowrap text-xs">
        {joinedDate}
      </td>

      {/* Action */}
      <td className="px-5 py-3.5 text-right">
        <button
          type="button"
          onClick={() => onManage(teacher)}
          className="px-3.5 py-1.5 bg-white dark:bg-[#20271B] border border-[#E0DED4] dark:border-[#35402D] rounded-lg text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/10 hover:border-[#D9A441] transition-colors cursor-pointer shadow-2xs"
        >
          Manage
        </button>
      </td>
    </tr>
  );
}
