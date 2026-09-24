export type PermissionModule =
  | "Governance"
  | "Curriculum"
  | "Review"
  | "Assessments"
  | "Finance"
  | "Media";

export type PermissionRisk = "Critical" | "High" | "Medium" | "Standard";

export type SystemRole = "admin" | "committee" | "teacher" | "student";

export interface PermissionDefinition {
  id: string;
  code: string;
  name: string;
  description: string;
  module: PermissionModule;
  risk: PermissionRisk;
  roles: SystemRole[];
  userCount?: number;
  lastAudited?: string;
}

export interface PermissionStats {
  totalPermissions: number;
  totalRoles: number;
  totalUsersWithAccess: number;
  criticalPermissionsCount: number;
  roleCounts: Record<SystemRole, number>;
}
