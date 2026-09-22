"use client";

import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import { useI18n } from "@/i18n";
import { interestOptions } from "@/data/data";
import { useAuthStore } from "@/stores/authStore";
import type { User } from "@/types/auth";
import { TeacherAvatarCard } from "./TeacherAvatarCard";
import { TeacherInfoForm } from "./TeacherInfoForm";
import { TeacherSubjectsTab } from "./TeacherSubjectsTab";
import { TeacherAvailabilityTab } from "./TeacherAvailabilityTab";

const interestLabelById = new Map(interestOptions.map((option) => [option.id, option.label]));

function mapSubjects(subjects?: string[]) {
  return (subjects || [])
    .map((subject) => interestLabelById.get(subject) || subject)
    .filter((subject, index, allSubjects) => subject && allSubjects.indexOf(subject) === index);
}

interface ProfileTabContentProps {
  onSaveRef?: React.MutableRefObject<(() => Promise<void>) | null>;
}

export function ProfileTabContent({ onSaveRef }: ProfileTabContentProps) {
  const { user } = useAuthStore();
  const profileKey = user?.id ? `${user.id}` : "loading";

  return <ProfileTabForm key={profileKey} user={user} onSaveRef={onSaveRef} />;
}

function ProfileTabForm({
  user,
  onSaveRef,
}: {
  user: User | null;
  onSaveRef?: React.MutableRefObject<(() => Promise<void>) | null>;
}) {
  const { t } = useI18n();
  const { updateProfile } = useAuthStore();

  const [profileTab, setProfileTab] = useState<"Teacher Information" | "Subjects" | "Availability">("Teacher Information");
  const [fullName, setFullName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [email, setEmail] = useState(user?.email || "");
  const [ordinationTitle, setOrdinationTitle] = useState(user?.ordinationTitle || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(user?.avatarUrl || user?.avatar);
  const [subjects, setSubjects] = useState(() => mapSubjects(user?.subjectsTaught || user?.interests));
  const [weeklyAvailability, setWeeklyAvailability] = useState<string[]>(user?.weeklyAvailability || []);

  const removeSubject = (sub: string) => setSubjects((prev) => prev.filter((s) => s !== sub));
  const addSubject = (sub: string) => !subjects.includes(sub) && setSubjects((prev) => [...prev, sub]);
  const toggleDay = (day: string) => setWeeklyAvailability((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));

  const handleSave = async () => {
    try {
      const parts = fullName.trim().split(/\s+/);
      const firstName = parts[0] || "";
      const lastName = parts.slice(1).join(" ") || "";

      await updateProfile({
        first_name: firstName,
        firstName,
        last_name: lastName,
        lastName,
        phone: phone.trim() ? phone.trim() : (user?.phone ? null : undefined),
        bio,
        ordinationTitle,
        subjectsTaught: subjects,
        weeklyAvailability,
      });
      toast.success(t("settings.saved") || "Profile updated successfully!");
    } catch (err: unknown) {
      toast.error("Failed to update profile.");
      throw err;
    }
  };

  useEffect(() => {
    if (onSaveRef) {
      onSaveRef.current = handleSave;
    }
  });

  const TAB_LABELS = {
    "Teacher Information": t("settings.tabTeacherInformation") || "Teacher Information",
    Subjects: t("settings.tabSubjects") || "Subjects",
    Availability: t("settings.tabAvailability") || "Availability",
  } as const;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* LEFT COLUMN: AVATAR CARD */}
      <div className="lg:col-span-4">
        <TeacherAvatarCard
          fullName={fullName}
          subtitle={subjects.length ? `Teacher - ${subjects.slice(0, 2).join(" & ")}` : "Teacher"}
          avatarUrl={avatarUrl}
          onAvatarChange={(url) => setAvatarUrl(url)}
        />
      </div>

      {/* RIGHT COLUMN: TABBED PROFILE DETAILS */}
      <div className="lg:col-span-8 bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl p-6 sm:p-7 space-y-6 shadow-xs">
        <div className="flex border-b border-[#E8E6DC] dark:border-[#2D3528] gap-6 text-xs font-bold">
          {(["Teacher Information", "Subjects", "Availability"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              className={`pb-3 transition-colors cursor-pointer ${
                profileTab === tab
                  ? "border-b-2 border-[#30402C] dark:border-[#A4C294] text-[#292907] dark:text-[#F3F5EE]"
                  : "text-[#77796E] dark:text-[#8D9685] hover:text-[#292907] dark:hover:text-[#F3F5EE]"
              }`}
              onClick={() => setProfileTab(tab)}
            >
              {TAB_LABELS[tab]}
            </button>
          ))}
        </div>

        {profileTab === "Teacher Information" && (
          <div className="space-y-4">
            <TeacherInfoForm
              fullName={fullName}
              setFullName={setFullName}
              phone={phone}
              setPhone={setPhone}
              email={email}
              setEmail={setEmail}
              ordinationTitle={ordinationTitle}
              setOrdinationTitle={setOrdinationTitle}
              bio={bio}
              setBio={setBio}
              subjects={subjects}
              onRemoveSubject={removeSubject}
              onAddSubject={addSubject}
              weeklyAvailability={weeklyAvailability}
              onToggleDay={toggleDay}
            />
          </div>
        )}

        {profileTab === "Subjects" && <TeacherSubjectsTab subjects={subjects} />}
        {profileTab === "Availability" && <TeacherAvailabilityTab weeklyAvailability={weeklyAvailability} />}
      </div>
    </div>
  );
}
