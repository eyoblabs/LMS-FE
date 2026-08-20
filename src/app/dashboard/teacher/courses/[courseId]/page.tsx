"use client";

import { useRouter, useParams } from "next/navigation";
import { TeacherCourseBuilder } from "@/components/dashboard/teacher/TeacherCourseBuilder";
import { useTeacherUIStore } from "@/stores/teacher";

export default function TeacherCourseBuilderPage() {
  const params = useParams();
  const courseId = typeof params.courseId === "string" ? params.courseId : "";
  const router = useRouter();
  const { setModal } = useTeacherUIStore();

  const handleClose = () => {
    router.push("/dashboard/teacher/courses");
  };

  const handleSubmitForReview = () => {
    setModal("submit");
    router.push("/dashboard/teacher/courses");
  };

  return (
    <TeacherCourseBuilder
      courseId={courseId}
      onClose={handleClose}
      onSubmitForReview={handleSubmitForReview}
    />
  );
}
