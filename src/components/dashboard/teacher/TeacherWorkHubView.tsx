"use client";

import React from "react";
import { Mic, FileText, HelpCircle, Award, ShieldCheck } from "lucide-react";
import { useI18n } from "@/i18n";
import { TeacherModal, TeacherView } from "@/data/data";
import { PortalHubTabs, type PortalHubTab } from "@/components/shared/PortalHubTabs";
import { PortalQuickGuide } from "@/components/shared/PortalQuickGuide";
import { TeacherAudioFeedbackView } from "./TeacherAudioFeedbackView";
import { TeacherAssignmentsView } from "./TeacherAssignmentsView";
import { TeacherQuizzesView } from "./TeacherQuizzesView";
import { TeacherCertificatesView } from "./TeacherCertificatesView";
import { TeacherModerationView } from "./TeacherModerationView";

interface TeacherWorkHubViewProps {
  activeView: TeacherView;
  onSelectTab: (tabView: TeacherView) => void;
  onOpenModal?: (modal: TeacherModal) => void;
}

const WORK_TABS = new Set<TeacherView>([
  "audio-feedback",
  "assignments",
  "quizzes",
  "certificates",
  "moderation",
]);

/**
 * Consolidated Teacher Hub for Student Work:
 * Audio Chants, Written Assignments, Quizzes, Fekad Certificates, and Gemgami Moderation Status.
 */
export function TeacherWorkHubView({
  activeView,
  onSelectTab,
  onOpenModal,
}: TeacherWorkHubViewProps) {
  const { t } = useI18n();
  const activeTab: TeacherView = WORK_TABS.has(activeView) ? activeView : "audio-feedback";

  const tabs: PortalHubTab[] = [
    { id: "audio-feedback", label: t("simpleTeacherNav.tabAudioWork"), icon: Mic },
    { id: "assignments", label: t("simpleTeacherNav.tabAssignments"), icon: FileText },
    { id: "quizzes", label: t("simpleTeacherNav.tabQuizzes"), icon: HelpCircle },
    { id: "certificates", label: t("simpleTeacherNav.tabCertificates"), icon: Award },
    { id: "moderation", label: t("simpleTeacherNav.tabReviewStatus"), icon: ShieldCheck },
  ];

  return (
    <div>
      <div className="px-4 sm:px-6 pt-4 sm:pt-6 space-y-4">
        <PortalHubTabs
          title={t("simpleTeacherNav.workHubTitle")}
          subtitle={t("simpleTeacherNav.workHubSubtitle")}
          tabs={tabs}
          activeTab={activeTab}
          onSelectTab={(tabId) => onSelectTab(tabId as TeacherView)}
        />
        <PortalQuickGuide
          guideId="teacher-work"
          title={t("quickGuides.teacherWorkTitle")}
          body={t("quickGuides.teacherWorkBody")}
        />
      </div>

      {activeTab === "audio-feedback" && <TeacherAudioFeedbackView onOpenModal={onOpenModal} />}
      {activeTab === "assignments" && <TeacherAssignmentsView onOpenModal={onOpenModal} />}
      {activeTab === "quizzes" && <TeacherQuizzesView onOpenModal={onOpenModal} />}
      {activeTab === "certificates" && <TeacherCertificatesView onOpenModal={onOpenModal} />}
      {activeTab === "moderation" && <TeacherModerationView />}
    </div>
  );
}
