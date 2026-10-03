export interface ReviewItem {
  id: string;
  courseId?: string;
  programId?: string;
  rating: number;
  body: string;
  studentId: string;
  studentName: string;
  studentRole?: string;
  studentEmail?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export type ReviewDistribution = Record<1 | 2 | 3 | 4 | 5, number>;

export interface ReviewListResponse {
  data: ReviewItem[];
  meta: {
    total: number;
    averageRating: number | null;
    ratingDistribution: ReviewDistribution;
  };
  pagination: {
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface ReviewSubmitPayload {
  rating: number;
  body?: string;
}
