"use client";

import React, { useState, useEffect } from "react";
import { X, FolderPlus, Save } from "lucide-react";
import { AcademicCategory, CreateCategoryPayload } from "@/types/admin/category";

interface CategoryFormModalProps {
  category: AcademicCategory | null;
  onSave: (payload: CreateCategoryPayload) => void;
  onCancel: () => void;
}

export function CategoryFormModal({ category, onSave, onCancel }: CategoryFormModalProps) {
  const [name, setName] = useState(category?.name || "");
  const [nameAmharic, setNameAmharic] = useState(category?.nameAmharic || "");
  const [code, setCode] = useState(category?.code || "");
  const [description, setDescription] = useState(category?.description || "");
  const [status, setStatus] = useState<"Active" | "Inactive">(category?.status === "Inactive" ? "Inactive" : "Active");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      name: name.trim(),
      nameAmharic: nameAmharic.trim() || undefined,
      code: code.trim() || undefined,
      description: description.trim() || undefined,
      status,
    });
  };

  const inputClass =
    "w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C]";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs font-manrope">
      <div className="bg-white dark:bg-[#1C2618] border border-[#E8E6DC] dark:border-[#2D3A26] rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-5 border-b border-[#EBE8DC] dark:border-[#2C3826]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#EAF1E7] dark:bg-[#253520] text-[#2C5228] dark:text-[#A9DEA5]">
              <FolderPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">
                {category ? "Edit Category" : "Add Academic Category"}
              </h3>
              <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">Platform discipline configuration</p>
            </div>
          </div>
          <button type="button" onClick={onCancel} className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
              Category Name (English) *
            </label>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sacred Music & Hymnology" className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Name (Amharic)
              </label>
              <input type="text" value={nameAmharic} onChange={(e) => setNameAmharic(e.target.value)} placeholder="e.g. ዜማ እና ያሬዳዊ ጥናት" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
                Category Code
              </label>
              <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. CAT-ZEMA-05" className={inputClass} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
              Description
            </label>
            <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Overview of canonical disciplines included..." className={inputClass} />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">
              Enrollment Status
            </label>
            <select value={status} onChange={(e) => setStatus(e.target.value as "Active" | "Inactive")} className={inputClass}>
              <option value="Active">Active (Open for course creation & enrollment)</option>
              <option value="Inactive">Inactive (Hidden from public catalog)</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#EBE8DC] dark:border-[#2C3826]">
            <button type="button" onClick={onCancel} className="px-3.5 py-2 text-xs font-semibold text-[#7A8272] hover:text-[#1E281C] cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={!name.trim()} className="px-4 py-2 bg-[#30402C] hover:bg-[#3D5238] disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer">
              <Save className="w-3.5 h-3.5" />
              {category ? "Save Changes" : "Create Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
