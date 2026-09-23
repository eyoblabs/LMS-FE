"use client";

import React from "react";
import { AdminTableRecord } from "@/types/admin";

interface AdminTableRowProps {
  record: AdminTableRecord;
}

export function AdminTableRow({ record: r }: AdminTableRowProps) {
  const getStatusBadge = () => {
    switch (r.status) {
      case "Active":
        return "bg-[#E6F3E6] text-[#285E2B]";
      case "Pending":
        return "bg-[#FEF5E7] text-[#9E6E16]";
      default:
        return "bg-[#FDECEC] text-[#A62828]";
    }
  };

  return (
    <tr className="hover:bg-[#FAF9F5] transition-colors">
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#E5E9E4] text-[#293B27] flex items-center justify-center font-bold text-xs shrink-0">
            {r.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-[#1E281C] truncate leading-tight">
              {r.nameAmharic || r.name}
            </p>
            <p className="text-[11px] text-[#7A8272] truncate">{r.email}</p>
          </div>
        </div>
      </td>
      <td className="px-5 py-3.5 font-medium text-[#292907]">{r.role}</td>
      <td className="px-5 py-3.5">
        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getStatusBadge()}`}>
          {r.status}
        </span>
      </td>
      <td className="px-5 py-3.5 text-[#636C5D]">{r.lastActivity}</td>
      <td className="px-5 py-3.5 text-right">
        <button
          type="button"
          className="px-3 py-1 bg-white border border-[#E0DED4] rounded-lg text-xs font-semibold text-[#292907] hover:bg-black/5 transition-colors cursor-pointer"
        >
          Manage
        </button>
      </td>
    </tr>
  );
}
