"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PlayCircle, FileText, Music, BookOpen } from "lucide-react";
import type { CourseLesson } from "@/types/course";

interface CourseLessonsAccordionProps {
  lessons?: CourseLesson[];
}

export function CourseLessonsAccordion({ lessons = [] }: CourseLessonsAccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>(
    lessons.length > 0 ? [`lesson-${lessons[0].id}`] : []
  );

  if (lessons.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#babab4] bg-[#faf8f2] p-8 text-center dark:border-[#2a3624] dark:bg-[#1e2318]">
        <BookOpen className="mb-3 h-8 w-8 text-[#30402C] dark:text-[#a8c99e]" />
        <h4 className="font-bricolage text-lg font-semibold text-[#292907] dark:text-[#ece9dd]">
          Curriculum in Preparation
        </h4>
        <p className="mt-1 text-sm text-[#575757] dark:text-[#a0a597]">
          Lessons and ecclesiastical materials are actively being reviewed and published.
        </p>
      </div>
    );
  }

  return (
    <Accordion
      value={openItems}
      onValueChange={(val) => setOpenItems(val as string[])}
      className="flex w-full flex-col gap-3"
    >
      {lessons.map((lesson, idx) => {
        const itemKey = `lesson-${lesson.id}`;
        const isOpen = openItems.includes(itemKey);
        const mins = lesson.durationSeconds ? Math.ceil(lesson.durationSeconds / 60) : null;

        return (
          <AccordionItem
            key={lesson.id}
            value={itemKey}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isOpen
                ? "border-2 border-[#e7e6e6] bg-[#f4f4f4] dark:border-[#384330] dark:bg-[#1f281b]"
                : "border border-[#babab4] bg-white dark:border-[#2a3624] dark:bg-[#182015]"
            }`}
          >
            <AccordionTrigger className="px-6 py-5 hover:no-underline">
              <div className="flex items-center gap-3 text-left">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFF2E5] font-manrope text-xs font-bold text-[#30402C] dark:bg-[#2b3827] dark:text-[#a8c99e]">
                  {lesson.order || idx + 1}
                </span>
                <span className="font-sans text-base font-medium text-[#292907] md:text-lg dark:text-[#ece9dd]">
                  {lesson.title}
                </span>
                {lesson.isPreview && (
                  <span className="rounded-full bg-[#d9a441]/20 px-2.5 py-0.5 font-manrope text-xs font-semibold text-[#8a6519] dark:text-[#e5b85e]">
                    Preview
                  </span>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-5 pt-0">
              <div className="flex flex-wrap items-center gap-4 border-t border-[#e2e1d8] pt-3 text-xs text-[#575757] md:text-sm dark:border-[#2a3624] dark:text-[#c9ccbb]">
                {mins && (
                  <span className="flex items-center gap-1.5 font-manrope font-medium">
                    <PlayCircle className="h-4 w-4 text-[#30402C] dark:text-[#a8c99e]" />
                    {mins} minutes
                  </span>
                )}
                {lesson.pdfUrl && (
                  <span className="flex items-center gap-1.5 font-manrope font-medium">
                    <FileText className="h-4 w-4 text-[#30402C] dark:text-[#a8c99e]" />
                    Study Notes (PDF)
                  </span>
                )}
                {lesson.audioUrl && (
                  <span className="flex items-center gap-1.5 font-manrope font-medium">
                    <Music className="h-4 w-4 text-[#30402C] dark:text-[#a8c99e]" />
                    Chant Audio Available
                  </span>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
