"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { useAdminPermissionsStore } from "@/stores/admin/useAdminPermissionsStore";
import { CustomRole, CustomRoleFormData, buildSystemRoles } from "./customRolesTypes";
import { CustomRoleCard } from "./CustomRoleCard";
import { CustomRolesSkeleton } from "./CustomRolesSkeleton";
import { RoleFormModal } from "./RoleFormModal";

export function AdminCustomRolesView() {
  const { permissions, roleCounts, isLoading, fetchPermissions } =
    useAdminPermissionsStore();

  const [customRoles, setCustomRoles] = useState<CustomRole[]>([]);
  const [editingRole, setEditingRole] = useState<CustomRole | undefined>(undefined);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    fetchPermissions();
  }, [fetchPermissions]);

  const systemRoles = useMemo(
    () => buildSystemRoles(permissions, roleCounts),
    [permissions, roleCounts]
  );

  const allRoles = useMemo(
    () => [...systemRoles, ...customRoles],
    [systemRoles, customRoles]
  );

  const handleCreateRole = useCallback((data: CustomRoleFormData) => {
    const newRole: CustomRole = {
      ...data,
      id: `custom-${Date.now()}`,
      userCount: 0,
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
      createdBy: "Current Admin",
      isSystem: false,
    };
    setCustomRoles((prev) => [...prev, newRole]);
    setIsFormOpen(false);
  }, []);

  const handleEditRole = useCallback(
    (data: CustomRoleFormData) => {
      if (!editingRole) return;
      setCustomRoles((prev) =>
        prev.map((r) =>
          r.id === editingRole.id
            ? { ...r, ...data, updatedAt: new Date().toISOString().split("T")[0] }
            : r
        )
      );
      setEditingRole(undefined);
      setIsFormOpen(false);
    },
    [editingRole]
  );

  const handleDeleteRole = useCallback((id: string) => {
    setCustomRoles((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const handleDuplicate = useCallback((role: CustomRole) => {
    const dup: CustomRole = {
      ...role,
      id: `custom-${Date.now()}`,
      name: `${role.name} (Copy)`,
      userCount: 0,
      isSystem: false,
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
      createdBy: "Current Admin",
    };
    setCustomRoles((prev) => [...prev, dup]);
  }, []);

  if (isLoading && permissions.length === 0) {
    return <CustomRolesSkeleton />;
  }

  return (
    <div className="space-y-5 font-manrope">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
              Custom Roles
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#E8E6DC] dark:bg-[#2A3624] text-[#292907] dark:text-[#ECE9DD]">
              {allRoles.length} Total
            </span>
          </div>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-0.5">
            System roles and custom permission bundles for fine-grained access control.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => fetchPermissions()}
            className="p-2 bg-white dark:bg-[#1E271B] border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => {
              setEditingRole(undefined);
              setIsFormOpen(true);
            }}
            className="px-3.5 py-2 bg-[#283C25] hover:bg-[#1E2E1B] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            New Custom Role
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {allRoles.map((role) => (
          <CustomRoleCard
            key={role.id}
            role={role}
            permissions={permissions}
            onEdit={(r) => {
              setEditingRole(r);
              setIsFormOpen(true);
            }}
            onDelete={handleDeleteRole}
            onDuplicate={handleDuplicate}
          />
        ))}
      </div>

      {isFormOpen && (
        <RoleFormModal
          role={editingRole}
          permissions={permissions}
          onSave={editingRole ? handleEditRole : handleCreateRole}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingRole(undefined);
          }}
        />
      )}
    </div>
  );
}
