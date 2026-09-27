"use client";

import React, { useEffect, useMemo } from "react";
import { useAdminCategoriesStore } from "@/stores/admin/useAdminCategoriesStore";
import { useI18n } from "@/i18n";
import { CategorySkeleton } from "./CategorySkeleton";
import { CategoryHeader } from "./CategoryHeader";
import { CategoryStatsCards } from "./CategoryStatsCards";
import { CategoryToolbar } from "./CategoryToolbar";
import { CategoryCard } from "./CategoryCard";
import { CategoryTable } from "./CategoryTable";
import { CategoryFormModal } from "./CategoryFormModal";
import { CategoryDetailDrawer } from "./CategoryDetailDrawer";

export function AdminCategoriesManagementView() {
  const { t } = useI18n();
  const {
    categories,
    stats,
    isLoading,
    searchQuery,
    statusFilter,
    viewMode,
    selectedCategory,
    isDrawerOpen,
    isFormOpen,
    editingCategory,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    openDrawer,
    closeDrawer,
    openForm,
    closeForm,
    setSearchQuery,
    setStatusFilter,
    setViewMode,
  } = useAdminCategoriesStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const filteredCategories = useMemo(() => {
    return categories.filter((cat) => {
      const matchStatus = statusFilter === "All" || cat.status === statusFilter;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        cat.name.toLowerCase().includes(q) ||
        cat.nameAmharic.toLowerCase().includes(q) ||
        cat.code.toLowerCase().includes(q) ||
        cat.slug.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [categories, statusFilter, searchQuery]);

  const handleExportCSV = () => {
    const headers = "ID,Name,NameAmharic,Code,Courses,Students,Status\n";
    const rows = filteredCategories
      .map((c) => `"${c.id}","${c.name}","${c.nameAmharic}","${c.code}",${c.courseCount},${c.studentCount},"${c.status}"`)
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `academic_categories_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading && categories.length === 0) {
    return <CategorySkeleton />;
  }

  return (
    <div className="space-y-6 font-manrope animate-in fade-in duration-200">
      <CategoryHeader
        categoryCount={categories.length}
        isLoading={isLoading}
        onRefresh={fetchCategories}
        onExport={handleExportCSV}
      />

      <CategoryStatsCards stats={stats} isLoading={isLoading} />

      <CategoryToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onAddCategory={() => openForm()}
      />

      {filteredCategories.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#1A2217] rounded-2xl border border-[#EBE8DC] dark:border-[#2C3826]">
          <p className="text-sm font-semibold text-[#1E281C] dark:text-[#ECE9DD]">
            {t("adminCategories.emptyTitle")}
          </p>
          <p className="text-xs text-[#7A8272] dark:text-[#9DA694] mt-1">
            {t("adminCategories.emptyHint")}
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCategories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onInspect={openDrawer}
              onEdit={openForm}
              onDelete={deleteCategory}
            />
          ))}
        </div>
      ) : (
        <CategoryTable
          categories={filteredCategories}
          isLoading={isLoading}
          onInspect={openDrawer}
          onEdit={openForm}
          onDelete={deleteCategory}
        />
      )}

      {isFormOpen && (
        <CategoryFormModal
          category={editingCategory}
          onSave={async (payload) => {
            if (editingCategory) {
              await updateCategory(editingCategory.id, payload);
            } else {
              await createCategory(payload);
            }
          }}
          onCancel={closeForm}
        />
      )}

      <CategoryDetailDrawer
        category={selectedCategory}
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        onEdit={openForm}
      />
    </div>
  );
}
