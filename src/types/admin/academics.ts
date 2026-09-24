export type ProgramType =
  | "long_term"
  | "diploma"
  | "certificate"
  | "advanced";

export type ProgramStatus = "Active" | "Draft" | "Review" | "Archived";

export interface ProgramCourse {
  id: string;
  title: string;
  code: string;
  semester: number;
  credits: number;
  instructorName?: string;
}

export interface AcademicProgram {
  id: string;
  code: string;
  name: string;
  nameAmharic: string;
  type: ProgramType;
  department: string;
  duration: string;
  totalSemesters: number;
  totalCredits: number;
  enrolledStudents: number;
  courseCount: number;
  courses: ProgramCourse[];
  leadInstructor: string;
  status: ProgramStatus;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProgramStats {
  totalPrograms: number;
  activePrograms: number;
  totalEnrollments: number;
  totalCourses: number;
  traditionalTracks: number;
}
