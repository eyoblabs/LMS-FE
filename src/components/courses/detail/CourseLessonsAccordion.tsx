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
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#babab4] bg-[#faf8f2] p-8 text-center">
        <BookOpen className="mb-3 h-8 w-8 text-[#30402C]" />
        <h4 className="font-bricolage text-lg font-semibold text-[#292907]">
          Curriculum in Preparation
        </h4>
        <p className="mt-1 text-sm text-[#575757]">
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
                ? "border-2 border-[#e7e6e6] bg-[#f4f4f4]"
                : "border border-[#babab4] bg-white"
            }`}
          >
            <AccordionTrigger className="px-6 py-5 hover:no-underline">
              <div className="flex items-center gap-3 text-left">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFF2E5] font-manrope text-xs font-bold text-[#30402C]">
                  {lesson.order || idx + 1}
                </span>
                <span className="font-sans text-base font-medium text-[#292907] md:text-lg">
                  {lesson.title}
                </span>
                {lesson.isPreview && (
                  <span className="rounded-full bg-[#d9a441]/20 px-2.5 py-0.5 font-manrope text-xs font-semibold text-[#8a6519]">
                    Preview
                  </span>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-5 pt-0">
              <div className="flex flex-wrap items-center gap-4 border-t border-[#e2e1d8] pt-3 text-xs text-[#575757] md:text-sm">
                {mins && (
                  <span className="flex items-center gap-1.5 font-manrope font-medium">
                    <PlayCircle className="h-4 w-4 text-[#30402C]" />
                    {mins} minutes
                  </span>
                )}
                {lesson.pdfUrl && (
                  <span className="flex items-center gap-1.5 font-manrope font-medium">
                    <FileText className="h-4 w-4 text-[#30402C]" />
                    Study Notes (PDF)
                  </span>
                )}
                {lesson.audioUrl && (
                  <span className="flex items-center gap-1.5 font-manrope font-medium">
                    <Music className="h-4 w-4 text-[#30402C]" />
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
