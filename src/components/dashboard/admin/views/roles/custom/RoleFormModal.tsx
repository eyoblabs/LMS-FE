"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { PermissionDefinition, PermissionModule, SystemRole } from "@/types/admin/permissions";
import { CustomRole, CustomRoleFormData } from "./customRolesTypes";
import { RolePermissionPicker } from "./RolePermissionPicker";

interface RoleFormModalProps {
  role?: CustomRole;
  permissions: PermissionDefinition[];
  onSave: (data: CustomRoleFormData) => void;
  onCancel: () => void;
}

export function RoleFormModal({ role, permissions, onSave, onCancel }: RoleFormModalProps) {
  const [name, setName] = useState(role?.name || "");
  const [description, setDescription] = useState(role?.description || "");
  const [baseRole, setBaseRole] = useState<SystemRole>(role?.baseRole || "student");
  const [selectedPerms, setSelectedPerms] = useState<Set<string>>(
    new Set(role?.permissionIds || [])
  );

  const togglePerm = (id: string) => {
    setSelectedPerms((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllInModule = (_mod: PermissionModule, modPerms: PermissionDefinition[]) => {
    const allSelected = modPerms.length > 0 && modPerms.every((p) => selectedPerms.has(p.id));
    setSelectedPerms((prev) => {
      const next = new Set(prev);
      for (const p of modPerms) {
        if (allSelected) next.delete(p.id);
        else next.add(p.id);
      }
      return next;
    });
  };

  const handleSave = () => {
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      description: description.trim(),
      baseRole,
      permissionIds: Array.from(selectedPerms),
    });
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center" onClick={onCancel}>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md" />
      <div
        className="relative w-full max-w-2xl max-h-[85vh] bg-white dark:bg-[#182016] rounded-2xl shadow-2xl flex flex-col border border-[#EFEEE7] dark:border-[#2C3826] m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#EFEEE7] dark:border-[#2A3424] flex items-center justify-between shrink-0">
          <h3 className="text-sm font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">
            {role ? "Edit Custom Role" : "Create Custom Role"}
          </h3>
          <button
            type="button"
            onClick={onCancel}
            className="w-7 h-7 rounded-full flex items-center justify-center text-gray-400 hover:text-[#292907] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5 font-manrope text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
                Role Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Content Moderator"
                className="w-full px-3 py-2.5 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
                Base Role
              </label>
              <select
                value={baseRole}
                onChange={(e) => setBaseRole(e.target.value as SystemRole)}
                className="w-full px-3 py-2.5 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#283C25] cursor-pointer"
              >
                <option value="student">Student</option>
                <option value="teacher">Instructor</option>
                <option value="committee">Committee</option>
                <option value="admin">Administrator</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the purpose and scope of this role..."
              rows={2}
              className="w-full px-3 py-2.5 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#283C25] resize-none"
            />
          </div>

          <RolePermissionPicker
            permissions={permissions}
            selectedPerms={selectedPerms}
            onTogglePerm={togglePerm}
            onToggleAllInModule={toggleAllInModule}
          />
        </div>

        <div className="px-6 py-4 border-t border-[#EFEEE7] dark:border-[#2A3424] flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl text-xs font-semibold border border-[#E0DED4] dark:border-[#2D3A27] text-[#292907] dark:text-[#ECE9DD] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!name.trim()}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-[#283C25] hover:bg-[#1E2E1B] text-white transition-colors cursor-pointer shadow-xs disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {role ? "Save Changes" : "Create Role"}
          </button>
        </div>
      </div>
    </div>
  );
}
