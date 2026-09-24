import { PermissionModule, SystemRole } from "@/types/admin/permissions";
import { LucideIcon, ShieldCheck, ScrollText, GraduationCap, Users } from "lucide-react";

export interface RoleConfig {
  id: SystemRole;
  label: string;
  description: string;
  color: string;
  icon: LucideIcon;
}

export const ROLES: RoleConfig[] = [
  {
    id: "admin",
    label: "Administrator",
    description: "Full platform governance & system control",
    color: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]",
    icon: ShieldCheck,
  },
  {
    id: "committee",
    label: "Gemgami Committee",
    description: "Theological review & content moderation",
    color: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]",
    icon: ScrollText,
  },
  {
    id: "teacher",
    label: "Instructor",
    description: "Course creation, grading & live classes",
    color: "bg-[#EAECE3] text-[#34482E] dark:bg-[#20291D] dark:text-[#A8BA9F]",
    icon: GraduationCap,
  },
  {
    id: "student",
    label: "Student",
    description: "Learning, assessments & certifications",
    color: "bg-[#F0EFEA] text-[#555C4D] dark:bg-[#282E24] dark:text-[#C5CCBE]",
    icon: Users,
  },
];

export const MODULE_ORDER: PermissionModule[] = [
  "Governance",
  "Curriculum",
  "Review",
  "Assessments",
  "Finance",
  "Media",
];

export const MODULE_COLORS: Record<PermissionModule, string> = {
  Governance: "bg-[#F3EFE6] text-[#8C6218] dark:bg-[#322A1E] dark:text-[#F3CA7E]",
  Curriculum: "bg-[#EAF1E7] text-[#2C5228] dark:bg-[#1E2C1C] dark:text-[#A9DEA5]",
  Review: "bg-[#EAECE3] text-[#34482E] dark:bg-[#20291D] dark:text-[#A8BA9F]",
  Assessments: "bg-[#EDF5FD] text-[#1E568A] dark:bg-[#1A2634] dark:text-[#88BBE6]",
  Finance: "bg-[#FDECEC] text-[#A62828] dark:bg-[#3D1E1E] dark:text-[#F39C9C]",
  Media: "bg-[#F0EFEA] text-[#555C4D] dark:bg-[#282E24] dark:text-[#C5CCBE]",
};
