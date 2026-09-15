"use client";

import { useRouter, useParams, notFound } from "next/navigation";
import { TeacherCourseBuilder } from "@/components/dashboard/teacher/TeacherCourseBuilder";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default function TeacherCourseBuilderPage() {
  const params = useParams();
  const rawId = typeof params.courseId === "string" ? params.courseId : "";

  // If the course ID is not a valid UUID, immediately trigger the 404 page
  if (!rawId || !UUID_REGEX.test(rawId)) {
    notFound();
  }

  const router = useRouter();

  const handleClose = () => {
    router.push("/dashboard/teacher/courses");
  };

  return (
    <TeacherCourseBuilder
      courseId={rawId}
      onClose={handleClose}
      onNotFound={() => notFound()}
    />
  );
}
