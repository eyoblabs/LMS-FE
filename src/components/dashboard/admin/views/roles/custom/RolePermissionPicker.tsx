"use client";

import React, { useState, useMemo } from "react";
import { ChevronDown, ChevronRight, Check, Search } from "lucide-react";
import { PermissionDefinition, PermissionModule } from "@/types/admin/permissions";
import { MODULE_ORDER } from "../rbacConstants";
import { cn } from "@/lib/utils";

interface RolePermissionPickerProps {
  permissions: PermissionDefinition[];
  selectedPerms: Set<string>;
  onTogglePerm: (id: string) => void;
  onToggleAllInModule: (mod: PermissionModule, perms: PermissionDefinition[]) => void;
}

export function RolePermissionPicker({
  permissions,
  selectedPerms,
  onTogglePerm,
  onToggleAllInModule,
}: RolePermissionPickerProps) {
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set(MODULE_ORDER));
  const [searchQuery, setSearchQuery] = useState("");

  const groupedPerms = useMemo(() => {
    const map = new Map<PermissionModule, PermissionDefinition[]>();
    for (const mod of MODULE_ORDER) map.set(mod, []);
    for (const p of permissions) {
      const arr = map.get(p.module);
      if (arr) arr.push(p);
    }
    return map;
  }, [permissions]);

  const filteredGrouped = useMemo(() => {
    if (!searchQuery.trim()) return groupedPerms;
    const q = searchQuery.toLowerCase();
    const map = new Map<PermissionModule, PermissionDefinition[]>();
    for (const [mod, perms] of groupedPerms) {
      const filtered = perms.filter(
        (p) => p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q)
      );
      if (filtered.length > 0) map.set(mod, filtered);
    }
    return map;
  }, [groupedPerms, searchQuery]);

  const toggleModule = (mod: string) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(mod)) next.delete(mod);
      else next.add(mod);
      return next;
    });
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="font-bold text-[11px] uppercase tracking-wider text-[#7B8573] dark:text-[#9DA694]">
          Permissions ({selectedPerms.size} selected)
        </label>
        <div className="relative w-48">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#7A8272]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter permissions..."
            className="w-full pl-8 pr-3 py-1.5 bg-[#F6F5F0] dark:bg-[#20291D] border border-[#EBE8DC] dark:border-[#2C3826] rounded-lg text-[11px] text-[#292907] dark:text-[#ECE9DD] placeholder:text-[#8D9684] focus:outline-none focus:ring-1 focus:ring-[#283C25]"
          />
        </div>
      </div>

      <div className="border border-[#EBE8DC] dark:border-[#2C3826] rounded-xl overflow-hidden bg-[#FAFAF6] dark:bg-[#1C2419] max-h-64 overflow-y-auto">
        {Array.from(filteredGrouped).map(([mod, perms]) => {
          const allSelected = perms.length > 0 && perms.every((p) => selectedPerms.has(p.id));
          const someSelected = perms.some((p) => selectedPerms.has(p.id));
          return (
            <div key={mod}>
              <div
                onClick={() => toggleModule(mod)}
                className="w-full flex items-center gap-2 px-3 py-2 bg-[#F2F1EC] dark:bg-[#1E271B] border-b border-[#EBE8DC] dark:border-[#2A3424] text-left cursor-pointer hover:bg-[#ECEAE0] dark:hover:bg-[#232C1F] transition-colors"
              >
                {expandedModules.has(mod) ? (
                  <ChevronDown className="w-3 h-3 text-[#7B8573]" />
                ) : (
                  <ChevronRight className="w-3 h-3 text-[#7B8573]" />
                )}
                <span className="font-bold text-[10px] uppercase tracking-wider text-[#555C4D] dark:text-[#9DA694] flex-1">
                  {mod}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleAllInModule(mod, perms);
                  }}
                  className={cn(
                    "px-2 py-0.5 rounded text-[9px] font-bold transition-colors cursor-pointer",
                    allSelected
                      ? "bg-[#283C25] text-white"
                      : someSelected
                        ? "bg-[#283C25]/20 text-[#283C25] dark:text-[#96A886]"
                        : "bg-[#E8E6DC] dark:bg-[#2A3424] text-[#7B8573]"
                  )}
                >
                  {allSelected ? "Deselect All" : "Select All"}
                </button>
              </div>
              {expandedModules.has(mod) &&
                perms.map((p) => (
                  <label
                    key={p.id}
                    onClick={() => onTogglePerm(p.id)}
                    className="flex items-center gap-2.5 px-4 py-2 border-b border-[#F0EFEA] dark:border-[#262F22] hover:bg-white dark:hover:bg-[#1E2519] transition-colors cursor-pointer"
                  >
                    <span
                      className={cn(
                        "w-4 h-4 rounded flex items-center justify-center shrink-0 border transition-colors",
                        selectedPerms.has(p.id)
                          ? "bg-[#283C25] border-[#283C25] text-white"
                          : "border-[#D5D3C5] dark:border-[#3A4A31] bg-white dark:bg-[#20291D]"
                      )}
                    >
                      {selectedPerms.has(p.id) && <Check className="w-3 h-3" strokeWidth={3} />}
                    </span>
                    <div className="flex-1 min-w-0">
                      <span className="font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
                        {p.name}
                      </span>
                      <span className="ml-2 font-mono text-[9px] text-[#9DA694]">{p.code}</span>
                    </div>
                  </label>
                ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
