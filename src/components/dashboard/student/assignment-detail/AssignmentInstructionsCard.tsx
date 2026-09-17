"use client";

import React from "react";
import { FileText, Download } from "lucide-react";
import { AssignmentAttachment } from "@/types/student";

interface AssignmentInstructionsCardProps {
  instructions: string;
  attachment?: AssignmentAttachment;
}

export function AssignmentInstructionsCard({
  instructions,
  attachment,
}: AssignmentInstructionsCardProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-base sm:text-lg font-bold text-[#1E231B] dark:text-[#F3F5EE]">
        Instructions
      </h2>
      <p className="text-sm text-[#4E5647] dark:text-[#B4C0AB] leading-relaxed">
        {instructions}
      </p>

      {attachment && (
        <a
          href={attachment.url}
          download={attachment.name}
          className="flex items-center justify-between px-4 py-3 bg-[#F4F3EB] dark:bg-[#1E251A] hover:bg-[#EAE8DE] dark:hover:bg-[#252E20] border border-[#E2E0D4] dark:border-[#2F3829] rounded-lg transition-colors group cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-4 h-4 text-[#5A6E4F] dark:text-[#8AA87A] shrink-0" />
            <span className="text-xs sm:text-sm font-medium text-[#2E3529] dark:text-[#D7DFD0] truncate">
              {attachment.name}
            </span>
            {attachment.fileSize && (
              <span className="text-[11px] text-[#7A8272] dark:text-[#8D9685]">
                ({attachment.fileSize})
              </span>
            )}
          </div>
          <Download className="w-4 h-4 text-[#7A8272] group-hover:text-[#263622] dark:group-hover:text-[#E8ECE2] shrink-0 transition-colors" />
        </a>
      )}
    </div>
  );
}
