"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { useI18n } from "@/i18n";

export function ProfileTabContent() {
  const { t } = useI18n();
  const [profileTab, setProfileTab] = useState<"Teacher Information" | "Subjects" | "Availability">(
    "Teacher Information"
  );
  const [subjects, setSubjects] = useState(["ቅኔ ቤት", "Ge’ez Language", "ዜማ ቤት"]);

  const removeSubject = (sub: string) => {
    setSubjects((prev) => prev.filter((s) => s !== sub));
  };

  const TAB_LABELS = {
    "Teacher Information": t("settings.tabTeacherInformation"),
    Subjects: t("settings.tabSubjects"),
    Availability: t("settings.tabAvailability"),
  } as const;

  return (
    <div className="space-y-6">
      {/* Sub tabs */}
      <div className="flex border-b border-[#E8E6DC] gap-6 text-xs font-bold">
        {(["Teacher Information", "Subjects", "Availability"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            className={`pb-2.5 transition-colors cursor-pointer ${
              profileTab === tab
                ? "border-b-2 border-[#30402C] text-[#292907]"
                : "text-[#77796E] hover:text-[#292907]"
            }`}
            onClick={() => setProfileTab(tab)}
          >
            {TAB_LABELS[tab]}
          </button>
        ))}
      </div>

      {profileTab === "Teacher Information" && (
        <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-4 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("settings.firstName")}</label>
              <input
                type="text"
                defaultValue="Meryem"
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-[#FCFCFA] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("settings.lastName")}</label>
              <input
                type="text"
                defaultValue="Worku"
                className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-[#FCFCFA] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("settings.emailAddress")}</label>
            <input
              type="email"
              defaultValue="meryem.worku@gubaye.org"
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-[#FCFCFA] focus:outline-none focus:ring-2 focus:ring-[#30402C]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("settings.bioQualifications")}</label>
            <textarea
              rows={3}
              defaultValue="Senior Teacher in Qene & Ge'ez Language. Certified instructor at Gubaye platform."
              className="w-full px-3.5 py-2.5 border border-[#C9D1B9] rounded-xl text-xs bg-[#FCFCFA] focus:outline-none focus:ring-2 focus:ring-[#30402C] resize-none"
            />
          </div>
        </div>
      )}

      {profileTab === "Subjects" && (
        <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-4 shadow-xs">
          <label className="block text-xs font-bold text-[#38452E]">{t("settings.taughtSubjects")}</label>
          <div className="flex flex-wrap gap-2">
            {subjects.map((sub) => (
              <span
                key={sub}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F6ED] border border-[#C9D1B9] text-[#30402C] rounded-xl text-xs font-bold"
              >
                {sub}
                <button
                  type="button"
                  onClick={() => removeSubject(sub)}
                  className="hover:text-red-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {profileTab === "Availability" && (
        <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-3 shadow-xs">
          <h4 className="text-xs font-bold text-[#292907]">{t("settings.teachingHours")}</h4>
          <p className="text-xs text-[#77796E]">{t("settings.teachingHoursText")}</p>
        </div>
      )}
    </div>
  );
}
