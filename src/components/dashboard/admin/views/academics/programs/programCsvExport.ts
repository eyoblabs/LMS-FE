import { AcademicProgram } from "@/types/admin/academics";

export function exportProgramsCsv(programs: AcademicProgram[]) {
  const headers = ["Code", "Name", "Amharic", "Type", "Duration", "Students", "Courses", "Status"];
  const rows = programs.map((p) => [
    p.code,
    `"${p.name.replaceAll('"', '""')}"`,
    `"${p.nameAmharic}"`,
    p.type,
    p.duration,
    p.enrolledStudents,
    p.courseCount,
    p.status,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  link.setAttribute("download", `academic_programs_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
