import { PermissionDefinition, SystemRole } from "@/types/admin/permissions";

export interface CustomRole {
  id: string;
  name: string;
  description: string;
  baseRole: SystemRole;
  permissionIds: string[];
  userCount: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  isSystem: boolean;
}

export type CustomRoleFormData = Omit<
  CustomRole,
  "id" | "userCount" | "createdAt" | "updatedAt" | "createdBy" | "isSystem"
>;

export function buildSystemRoles(
  permissions: PermissionDefinition[],
  roleCounts: Record<SystemRole, number>
): CustomRole[] {
  const roleNames: Record<SystemRole, string> = {
    admin: "Administrator",
    committee: "Gemgami Committee",
    teacher: "Instructor",
    student: "Student",
  };
  const roleDescs: Record<SystemRole, string> = {
    admin: "Full platform governance, user management, finance & system control",
    committee: "Theological content review, manuscript auditing & committee voting",
    teacher: "Course creation, grading, live classes & student assessments",
    student: "Course enrollment, assessments, certifications & live attendance",
  };
  const roles: SystemRole[] = ["admin", "committee", "teacher", "student"];

  return roles.map((r) => ({
    id: `system-${r}`,
    name: roleNames[r],
    description: roleDescs[r],
    baseRole: r,
    permissionIds: permissions.filter((p) => p.roles.includes(r)).map((p) => p.id),
    userCount: roleCounts[r] || 0,
    createdAt: "2024-01-01",
    updatedAt: new Date().toISOString().split("T")[0],
    createdBy: "System",
    isSystem: true,
  }));
}
