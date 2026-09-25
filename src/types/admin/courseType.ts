export type CourseDeliveryMode = "Live" | "Self-Paced" | "Hybrid" | "Traditional Gubaye" | "Audit";

export interface AcademicCourseType {
  id: string;
  code: string;
  slug: string;
  name: string;
  nameAmharic: string;
  deliveryMode: CourseDeliveryMode;
  description: string;
  courseCount: number;
  studentCount: number;
  hasCertificate: boolean;
  hasAttendance: boolean;
  status: "Active" | "Inactive";
  color: string;
  badgeText?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CourseTypeStats {
  totalTypes: number;
  activeTypes: number;
  totalCoursesMapped: number;
  totalEnrolledStudents: number;
}

export interface CreateCourseTypePayload {
  name: string;
  nameAmharic?: string;
  code?: string;
  deliveryMode: CourseDeliveryMode;
  description?: string;
  hasCertificate?: boolean;
  hasAttendance?: boolean;
  status?: "Active" | "Inactive";
  color?: string;
}

export type UpdateCourseTypePayload = Partial<CreateCourseTypePayload>;

export interface CourseTypesApiResponse {
  courseTypes: AcademicCourseType[];
  stats: CourseTypeStats;
}
