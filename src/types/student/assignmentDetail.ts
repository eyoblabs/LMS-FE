export interface RubricCriterion {
  id: string;
  title: string;
  points: number;
}

export interface AssignmentAttachment {
  id: string;
  name: string;
  url: string;
  fileSize?: string;
}

export interface StudentAssignmentDetail {
  id: string;
  courseId?: string;
  title: string;
  courseTitle: string;
  instructorName: string;
  totalPoints: number;
  dueDate: string;
  dueLabel: string;
  instructions: string;
  status: "In progress" | "Submitted" | "Graded" | "Late";
  scoreText?: string;
  attachment?: AssignmentAttachment;
  rubric: RubricCriterion[];
}
