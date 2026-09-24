import { PermissionDefinition } from "@/types/admin/permissions";
import { ROLES } from "../rbacConstants";

export function exportRbacCsv(permissions: PermissionDefinition[]) {
  const headers = ["Module", "Permission", "Code", ...ROLES.map((r) => r.label)];
  const rows = permissions.map((p) => [
    p.module,
    `"${p.name.replaceAll('"', '""')}"`,
    p.code,
    ...ROLES.map((r) => (p.roles.includes(r.id) ? "YES" : "NO")),
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  link.setAttribute("download", `rbac_matrix_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
