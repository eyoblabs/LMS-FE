"use client";

import React from "react";
import { Users, GraduationCap, ShieldCheck, UserCog } from "lucide-react";
import { useAdminUIStore } from "@/stores/admin/useAdminUIStore";
import { useI18n } from "@/i18n";
import { PortalHubTabs, type PortalHubTab } from "@/components/shared/PortalHubTabs";
import { PortalQuickGuide } from "@/components/shared/PortalQuickGuide";
import { AdminStudentManagementView } from "./AdminStudentManagementView";
import { AdminTeacherManagementView } from "../teachers/AdminTeacherManagementView";
import { AdminGemgamiManagementView } from "../gemgami/AdminGemgamiManagementView";
import { AdminAdminsManagementView } from "../admins/AdminAdminsManagementView";

const VALID_PEOPLE_TABS = new Set(["students", "teachers", "gemgami", "admins"]);

export function AdminPeopleHubView() {
  const { t } = useI18n();
  const { currentSubItem, setSection } = useAdminUIStore();

  const activeTab = VALID_PEOPLE_TABS.has(currentSubItem) ? currentSubItem : "students";

  const tabs: PortalHubTab[] = [
    { id: "students", label: t("simpleAdminNav.tabStudents"), icon: GraduationCap },
    { id: "teachers", label: t("simpleAdminNav.tabTeachers"), icon: Users },
    { id: "gemgami", label: t("simpleAdminNav.tabGemgami"), icon: ShieldCheck },
    { id: "admins", label: t("simpleAdminNav.tabAdmins"), icon: UserCog },
  ];

  const handleSelectTab = (tabId: string) => {
    setSection("users", tabId);
    const href =
      tabId === "students" ? "/dashboard/admin/users" : `/dashboard/admin/users/${tabId}`;
    window.history.pushState(null, "", href);
  };

  return (
    <div className="space-y-6">
      <PortalHubTabs
        title={t("simpleAdminNav.people")}
        subtitle={t("simpleAdminNav.peopleSubtitle")}
        tabs={tabs}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      <PortalQuickGuide
        guideId="admin-people"
        title={t("quickGuides.adminPeopleTitle")}
        body={t("quickGuides.adminPeopleBody")}
      />

      {activeTab === "teachers" && <AdminTeacherManagementView />}
      {activeTab === "gemgami" && <AdminGemgamiManagementView />}
      {activeTab === "admins" && <AdminAdminsManagementView />}
      {activeTab === "students" && <AdminStudentManagementView />}
    </div>
  );
}
