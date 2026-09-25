export interface AcademicCategory {
  id: string;
  code: string;
  slug: string;
  name: string;
  nameAmharic: string;
  nameGeez?: string;
  description: string;
  courseCount: number;
  studentCount: number;
  status: "Active" | "Inactive" | "Archived";
  color?: string;
  iconName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryStats {
  totalCategories: number;
  activeCategories: number;
  totalCoursesMapped: number;
  totalStudentsEnrolled: number;
}

export interface CreateCategoryPayload {
  name: string;
  nameAmharic?: string;
  nameGeez?: string;
  code?: string;
  slug?: string;
  description?: string;
  status?: "Active" | "Inactive";
  color?: string;
}

export interface UpdateCategoryPayload extends Partial<CreateCategoryPayload> {
  id?: string;
}

export interface CategoriesApiResponse {
  categories: AcademicCategory[];
  stats: CategoryStats;
}
