"use client";

import { Clock, BookOpen, BarChart3, Globe, Award, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgramInfo } from "@/types/program";

interface ProgramInfoSidebarProps {
  info: ProgramInfo;
  onEnroll: () => void;
}

export function ProgramInfoSidebar({ info, onEnroll }: ProgramInfoSidebarProps) {
  const items = [
    { icon: Clock, label: "Duration", value: info.duration },
    { icon: BookOpen, label: "Lessons", value: info.lessons },
    { icon: BarChart3, label: "Level", value: info.level },
    { icon: Globe, label: "Language", value: info.language },
    { icon: Award, label: "Certificate", value: info.certificate },
    { icon: Calendar, label: "Last Update", value: info.lastUpdated },
  ];

  return (
    <div className="sticky top-28 rounded-2xl border border-[#EBE8DC] bg-white p-6 shadow-xs dark:border-[#283222] dark:bg-[#1a2016]">
      <h3 className="mb-5 font-bricolage text-lg font-bold text-[#292907] dark:text-[#f7f5ee]">
        Course Information
      </h3>

      <div className="divide-y divide-[#EBE8DC] dark:divide-[#283222]">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <div
              key={it.label}
              className="flex items-center justify-between py-3.5 text-xs font-manrope"
            >
              <div className="flex items-center gap-2.5 text-[#5D5F4D] dark:text-[#a8ad97]">
                <Icon className="h-4 w-4 text-[#888A75]" />
                <span>{it.label}</span>
              </div>
              <span className="font-semibold text-[#292907] dark:text-[#f7f5ee]">
                {it.value}
              </span>
            </div>
          );
        })}
      </div>

      <Button
        type="button"
        onClick={onEnroll}
        className="mt-6 h-11 w-full cursor-pointer rounded-xl border border-[#282906] bg-transparent font-manrope text-xs font-bold uppercase tracking-wider text-[#292907] transition-all duration-300 hover:bg-[#282906] hover:text-white dark:border-[#384330] dark:text-[#ece9dd] dark:hover:border-[#d9a441] dark:hover:bg-[#d9a441] dark:hover:text-[#1a2016]"
      >
        ENROLL NOW
      </Button>
    </div>
  );
}
