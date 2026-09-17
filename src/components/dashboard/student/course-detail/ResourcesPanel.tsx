"use client";

import React from "react";
import { FileText, Download, Music, Video } from "lucide-react";
import type { BackendCourseLesson } from "@/types/student/courseDetail";

interface ResourcesPanelProps {
  lessons: BackendCourseLesson[];
}

export function ResourcesPanel({ lessons }: ResourcesPanelProps) {
  const resources = buildResources(lessons);

  if (resources.length === 0) {
    return (
      <div className="p-10 text-center space-y-2">
        <FileText className="w-8 h-8 text-[#9EA695] mx-auto" />
        <h3 className="text-sm font-semibold text-[#1B2117] dark:text-[#EAEFE6]">
          No resources available
        </h3>
        <p className="text-xs text-[#7A8172] dark:text-[#8D9685]">
          Downloadable resources will appear here once your instructor uploads them.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl overflow-hidden shadow-2xs">
      <div className="p-5 border-b border-[#E8E6DC] dark:border-[#2D3528]">
        <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#EAEFE6]">
          Downloadable resources
        </h3>
        <p className="text-[10px] text-[#7A8172] dark:text-[#8D9685] mt-0.5">
          {resources.length} file{resources.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="divide-y divide-[#E8E6DC] dark:divide-[#2D3528]">
        {resources.map((resource) => (
          <a
            key={resource.id}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-4 sm:px-5 hover:bg-[#F9FBF6] dark:hover:bg-[#1F271B] transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 shrink-0 rounded-lg bg-[#EEF2E8] dark:bg-[#232B1E] flex items-center justify-center">
                {resource.kind === "video" ? (
                  <Video className="w-4 h-4 text-[#30402C] dark:text-[#A4C294]" />
                ) : resource.kind === "audio" ? (
                  <Music className="w-4 h-4 text-[#30402C] dark:text-[#A4C294]" />
                ) : (
                  <FileText className="w-4 h-4 text-[#30402C] dark:text-[#A4C294]" />
                )}
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-medium text-[#1E231B] dark:text-[#ECEFE6] truncate group-hover:text-[#263622] dark:group-hover:text-[#CBE3B7] transition-colors">
                  {resource.title}
                </h4>
                <span className="text-[10px] text-[#7A8272] dark:text-[#8D9685] uppercase font-medium">
                  {resource.kind}
                </span>
              </div>
            </div>

            <Download className="w-4 h-4 text-[#9EA695] group-hover:text-[#263622] dark:group-hover:text-[#E8ECE2] transition-colors shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}

interface ResourceItem {
  id: string;
  title: string;
  kind: "pdf" | "video" | "audio";
  url: string;
}

function buildResources(lessons: BackendCourseLesson[]): ResourceItem[] {
  const resources: ResourceItem[] = [];
  if (!lessons) return resources;

  for (const lesson of lessons) {
    if (lesson.pdfUrl) {
      resources.push({
        id: `${lesson.id}-pdf`,
        title: `${lesson.title} — PDF`,
        kind: "pdf",
        url: lesson.pdfUrl,
      });
    }
    if (lesson.audioUrl) {
      resources.push({
        id: `${lesson.id}-audio`,
        title: `${lesson.title} — Audio`,
        kind: "audio",
        url: lesson.audioUrl,
      });
    }
    if (lesson.videoUrl) {
      resources.push({
        id: `${lesson.id}-video`,
        title: `${lesson.title} — Video`,
        kind: "video",
        url: lesson.videoUrl,
      });
    }
  }

  return resources;
}
