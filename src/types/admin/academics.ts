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

export type CurriculumStatus = "Active" | "Draft" | "Review" | "Archived";

export interface CurriculumModule {
  id: string;
  code: string;
  title: string;
  titleAmharic: string;
  programId: string;
  programName: string;
  academicYear: number;
  semester: number;
  credits: number;
  lectureHours: number;
  practicalHours: number;
  passingScore: number;
  totalLessons: number;
  competencies: string[];
  prerequisites: string[];
  assessmentMethod: string;
  status: CurriculumStatus;
  description: string;
  updatedAt: string;
}

export interface CurriculumStats {
  totalModules: number;
  activeModules: number;
  totalCreditHours: number;
  totalLessons: number;
}
