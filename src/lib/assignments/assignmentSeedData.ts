import { AssignmentListItemData } from "@/stores/student/useStudentAssignmentsStore";
import { StudentAssignmentDetail } from "@/types/student";

export const DEFAULT_ASSIGNMENTS: AssignmentListItemData[] = [
  {
    id: "grammar-exercises-noun-forms",
    orderNumber: 1,
    title: "Ge'ez Morphology & Noun Conjugation Exercises",
    statusLabel: "Due tomorrow · In progress",
    isCompleted: false,
  },
  {
    id: "wax-and-gold-qene-analysis",
    orderNumber: 2,
    title: "Wax & Gold (ሰምና ወርቅ) Qene Theological Analysis",
    statusLabel: "Submitted · Awaiting grade",
    isCompleted: false,
  },
  {
    id: "digua-hymnology-transcription",
    orderNumber: 3,
    title: "Saint Yared Digua Hymnology Transcription",
    statusLabel: "Graded · 94 / 100",
    isCompleted: true,
  },
  {
    id: "patristic-exegesis-essay",
    orderNumber: 4,
    title: "Early Alexandrian & Ethiopian Patristic Exegesis",
    statusLabel: "Due tomorrow · In progress",
    isCompleted: false,
  },
];

export function getDefaultAssignmentDetail(
  id: string
): StudentAssignmentDetail {
  return {
    id,
    title: "Ge'ez Morphology & Noun Conjugation Exercises",
    courseTitle: "Classical Ge'ez Grammar & Syntax I",
    instructorName: "Memhir Solomon Kassa",
    totalPoints: 100,
    dueDate: "2026-10-06T23:59:00Z",
    dueLabel: "Tomorrow at 11:59 PM",
    instructions:
      "Analyze the root stems for the provided 15 nouns from the Book of Enoch and Psalter of David. Decline each in the nominative, accusative, and construct state, noting vocalic shifts in the 6th and 7th orders.",
    status: "In progress",
    attachment: {
      id: "att-1",
      name: "Geez_Noun_Decline_Worksheet.pdf",
      url: "/docs/geez-noun-worksheet.pdf",
      fileSize: "1.4 MB",
    },
    rubric: [
      { id: "r1", title: "Morphological accuracy of root identification", points: 30 },
      { id: "r2", title: "Correct declension in construct state", points: 35 },
      { id: "r3", title: "Orthography and calligraphic fidel accuracy", points: 20 },
      { id: "r4", title: "Scholarly commentary and references", points: 15 },
    ],
  };
}
