"use client";

import { useParams } from "next/navigation";
import { CoursePreviewView } from "@/components/dashboard/teacher/courses/CoursePreviewView";

export default function TeacherCoursePreviewPage() {
  const params = useParams();
  const courseId = typeof params.courseId === "string" ? params.courseId : "";

  return <CoursePreviewView courseId={courseId} />;
}
