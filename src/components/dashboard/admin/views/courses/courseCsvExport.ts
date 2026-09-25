import { AdminCourse } from "@/types/admin/courses";

export function exportCoursesCsv(courses: AdminCourse[]) {
  const headers = [
    "Course ID",
    "Title",
    "Amharic Title",
    "Category",
    "Type",
    "Status",
    "Instructor",
    "Instructor Email",
    "Price",
    "Currency",
    "Enrolled Students",
    "Lessons Count",
    "Published Date",
    "Archived",
    "Created Date",
  ];

  const rows = courses.map((c) => [
    `"${c.id}"`,
    `"${(c.title || "").replace(/"/g, '""')}"`,
    `"${(c.titleAmharic || "").replace(/"/g, '""')}"`,
    `"${c.category}"`,
    `"${c.courseType === "long_term" ? "Long Term" : "Short Term"}"`,
    `"${c.status}"`,
    `"${(c.teacherName || "Unassigned").replace(/"/g, '""')}"`,
    `"${c.teacherEmail || ""}"`,
    `"${c.isFree ? "Free" : c.price}"`,
    `"${c.currency}"`,
    c.students || 0,
    c.lessonsCount || 0,
    `"${c.publishedAt ? c.publishedAt.split("T")[0] : "—"}"`,
    `"${c.isArchived ? "Yes" : "No"}"`,
    `"${c.createdAt ? c.createdAt.split("T")[0] : ""}"`,
  ]);

  const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `gubae_courses_oversight_${new Date().toISOString().split("T")[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
