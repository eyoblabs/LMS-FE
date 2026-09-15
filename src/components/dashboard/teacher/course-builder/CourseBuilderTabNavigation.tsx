"use client";

import { Button } from "@/components/ui/button";
import { teacherBuilderTabs } from "@/data/data";

interface CourseBuilderTabNavigationProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
}

export const CourseBuilderTabNavigation = ({
  currentTab,
  onSelectTab,
}: CourseBuilderTabNavigationProps) => {
  return (
    <nav className="space-y-1">
      {teacherBuilderTabs.map((tab) => {
        const isActive = currentTab === tab;
        return (
          <Button
            key={tab}
            type="button"
            className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${isActive
              ? "bg-[#30402C] text-white shadow-xs"
              : "text-[#565950] hover:bg-[#F4F6ED] hover:text-[#292907]"
              }`}
            onClick={() => onSelectTab(tab)}
          >
            {tab}
          </Button>
        );
      })}
    </nav>
  );
}
