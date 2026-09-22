"use client";

import { TeacherSubjectsField } from "./TeacherSubjectsField";
import { TeacherAvailabilityDays } from "./TeacherAvailabilityDays";

interface TeacherInfoFormProps {
  fullName: string;
  setFullName: (val: string) => void;
  phone: string;
  setPhone: (val: string) => void;
  email: string;
  setEmail: (val: string) => void;
  ordinationTitle: string;
  setOrdinationTitle: (val: string) => void;
  bio: string;
  setBio: (val: string) => void;
  subjects: string[];
  onRemoveSubject: (sub: string) => void;
  onAddSubject: (sub: string) => void;
  weeklyAvailability: string[];
  onToggleDay: (day: string) => void;
}

export function TeacherInfoForm({
  fullName,
  setFullName,
  phone,
  setPhone,
  email,
  setEmail,
  ordinationTitle,
  setOrdinationTitle,
  bio,
  setBio,
  subjects,
  onRemoveSubject,
  onAddSubject,
  weeklyAvailability,
  onToggleDay,
}: TeacherInfoFormProps) {
  return (
    <div className="space-y-4">
      {/* Row 1: Full name & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#38452E] dark:text-[#C5CEBC] mb-1.5">
            Full name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-[#C9D1B9] dark:border-[#384333] rounded-xl text-xs bg-[#FCFCFA] dark:bg-[#161D13] text-[#1E231B] dark:text-[#F3F5EE] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#38452E] dark:text-[#C5CEBC] mb-1.5">
            Phone
          </label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-[#C9D1B9] dark:border-[#384333] rounded-xl text-xs bg-[#FCFCFA] dark:bg-[#161D13] text-[#1E231B] dark:text-[#F3F5EE] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
          />
        </div>
      </div>

      {/* Row 2: Email & Ordination/Title */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#38452E] dark:text-[#C5CEBC] mb-1.5">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-[#C9D1B9] dark:border-[#384333] rounded-xl text-xs bg-[#FCFCFA] dark:bg-[#161D13] text-[#1E231B] dark:text-[#F3F5EE] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#38452E] dark:text-[#C5CEBC] mb-1.5">
            Ordination / Title
          </label>
          <input
            type="text"
            value={ordinationTitle}
            onChange={(e) => setOrdinationTitle(e.target.value)}
            className="w-full px-3.5 py-2.5 border border-[#C9D1B9] dark:border-[#384333] rounded-xl text-xs bg-[#FCFCFA] dark:bg-[#161D13] text-[#1E231B] dark:text-[#F3F5EE] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
          />
        </div>
      </div>

      {/* Row 3: Bio */}
      <div>
        <label className="block text-xs font-bold text-[#38452E] dark:text-[#C5CEBC] mb-1.5">
          Bio
        </label>
        <textarea
          rows={3}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full px-3.5 py-2.5 border border-[#C9D1B9] dark:border-[#384333] rounded-xl text-xs bg-[#FCFCFA] dark:bg-[#161D13] text-[#1E231B] dark:text-[#F3F5EE] focus:outline-none focus:ring-2 focus:ring-[#30402C] resize-none leading-relaxed"
        />
      </div>

      {/* Row 4: Subjects taught */}
      <TeacherSubjectsField
        subjects={subjects}
        onRemoveSubject={onRemoveSubject}
        onAddSubject={onAddSubject}
      />

      {/* Row 5: Weekly availability */}
      <TeacherAvailabilityDays
        weeklyAvailability={weeklyAvailability}
        onToggleDay={onToggleDay}
      />
    </div>
  );
}
