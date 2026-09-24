import { CurriculumModule } from "@/types/admin/academics";

export function exportCurriculumCsv(modules: CurriculumModule[]) {
  const headers = [
    "Code",
    "Title",
    "Amharic",
    "Program",
    "Year",
    "Semester",
    "Credits",
    "LectureHours",
    "PracticalHours",
    "Lessons",
    "Status",
  ];
  const rows = modules.map((m) => [
    m.code,
    `"${m.title.replaceAll('"', '""')}"`,
    `"${m.titleAmharic}"`,
    `"${m.programName}"`,
    m.academicYear,
    m.semester,
    m.credits,
    m.lectureHours,
    m.practicalHours,
    m.totalLessons,
    m.status,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  link.setAttribute("download", `academic_curriculum_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
