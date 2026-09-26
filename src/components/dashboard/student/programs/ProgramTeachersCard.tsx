"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/i18n";
import type { TranslationKey } from "@/i18n";
import { useStudentProgramsStore } from "@/stores/student/useStudentProgramsStore";
import type { ProgramTeacher } from "@/types/student/program";

const getTeacherAvatarUrl = (teacher: ProgramTeacher): string | undefined => {
  const t = teacher as unknown as Record<string, unknown>;
  const raw =
    (typeof t.avatarUrl === "string" && t.avatarUrl) ||
    (typeof t.avatar_url === "string" && t.avatar_url) ||
    (typeof t.avatar === "string" && t.avatar) ||
    (typeof t.profilePicture === "string" && t.profilePicture) ||
    (typeof t.profile_picture === "string" && t.profile_picture) ||
    (typeof t.picture === "string" && t.picture) ||
    (typeof t.imageUrl === "string" && t.imageUrl) ||
    (typeof t.image_url === "string" && t.image_url);

  if (!raw) return undefined;
  if (raw.startsWith("http://") || raw.startsWith("https://") || raw.startsWith("data:")) {
    return raw;
  }
  const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000";
  return `${backendBase.replace(/\/$/, "")}/${raw.replace(/^\//, "")}`;
}

function TeacherAvatar({ teacher }: { teacher: ProgramTeacher }) {
  const [imgError, setImgError] = useState(false);
  const avatarSrc = getTeacherAvatarUrl(teacher);

  if (!avatarSrc || imgError) {
    return (
      <div className="w-9 h-9 rounded-full bg-[#20291C] text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-2xs select-none">
        {teacher.initials}
      </div>
    );
  }

  return (
    <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs">
      <Image
        src={avatarSrc}
        alt={teacher.name}
        fill
        unoptimized
        className="object-cover rounded-full"
        onError={() => setImgError(true)}
      />
    </div>
  );
}

export function ProgramTeachersCard() {
  const { t } = useI18n();
  const { program } = useStudentProgramsStore();

  // officeHours arrives as English text from the store. Map the values we know;
  // anything else falls through untranslated.
  // TODO(i18n): no key exists for office hour values outside this one.
  const officeHoursKeys = React.useMemo<Record<string, TranslationKey>>(
    () => ({ "Office hours Tue 3 PM": "studentPrograms.teacherOfficeHours" }),
    []
  );

  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-[#1C2218] border border-[#E7E5DB] dark:border-[#2C3425] shadow-2xs space-y-4">
      <h2 className="text-base font-bold text-[#1B2117] dark:text-[#EAEFE6]">
        {t("studentPrograms.yourTeachers")}
      </h2>

      <div className="space-y-3">
        {program.teachers.length === 0 ? (
          <p className="text-xs text-[#707768] dark:text-[#A2A99A] py-2">
            {t("studentPrograms.noInstructors")}
          </p>
        ) : (
          program.teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="flex items-center justify-between gap-4 p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#20271B] border border-[#EFECE0] dark:border-[#2B3423]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <TeacherAvatar teacher={teacher} />

                {/* Teacher Info */}
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#1B2117] dark:text-[#ECF0E7] truncate">
                    {teacher.name}
                  </h3>
                  <p className="text-xs text-[#707768] dark:text-[#A2A99A] mt-0.5 truncate">
                    {teacher.course} ·{" "}
                    {officeHoursKeys[teacher.officeHours]
                      ? t(officeHoursKeys[teacher.officeHours])
                      : teacher.officeHours}
                  </p>
                </div>
              </div>

              {/* Message Action */}
              <Link
                href="/dashboard/discussions"
                className="px-4 py-1.5 rounded-xl bg-white dark:bg-[#1E241B] border border-[#E5E3D8] dark:border-[#2F3628] text-xs font-semibold text-[#1F251A] dark:text-[#ECF0E7] hover:bg-[#F4F2E9] dark:hover:bg-[#262F22] shrink-0 transition-colors shadow-2xs"
              >
                {t("studentCommon.message")}
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

