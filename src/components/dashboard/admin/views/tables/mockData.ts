import { AdminTableRecord } from "@/types/admin";

export const MOCK_ADMIN_RECORDS: Record<string, AdminTableRecord[]> = {
  default: [
    {
      id: "1",
      name: "Selam Abebe",
      nameAmharic: "ሰላም አበበ",
      email: "selam.abebe@gubae.edu.et",
      role: "Student",
      status: "Active",
      lastActivity: "Jul 29, 2026",
    },
    {
      id: "2",
      name: "Fr. Dawit Tesfaye",
      nameAmharic: "ቀሲስ ዳዊት ተስፋዬ",
      email: "fr.dawit.tesfaye@gubae.edu.et",
      role: "Teacher",
      status: "Active",
      lastActivity: "Jul 29, 2026",
    },
    {
      id: "3",
      name: "Marta Bekele",
      nameAmharic: "ማርታ በቀለ",
      email: "marta.bekele@gubae.edu.et",
      role: "Gemgami",
      status: "Pending",
      lastActivity: "Jul 28, 2026",
    },
    {
      id: "4",
      name: "Meron Alemu",
      nameAmharic: "ሜሮን አለሙ",
      email: "meron.alemu@gubae.edu.et",
      role: "Admission Officer",
      status: "Active",
      lastActivity: "Jul 28, 2026",
    },
    {
      id: "5",
      name: "Abel Girma",
      nameAmharic: "አቤል ግርማ",
      email: "abel.girma@gubae.edu.et",
      role: "Student",
      status: "Suspended",
      lastActivity: "Jul 27, 2026",
    },
  ],
};
