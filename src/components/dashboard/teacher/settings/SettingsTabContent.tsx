"use client";

import React from "react";

interface SettingsTabContentProps {
  notifications: {
    submissions: boolean;
    reviews: boolean;
    reminders: boolean;
    messages: boolean;
    digest: boolean;
  };
  toggleNotif: (key: keyof SettingsTabContentProps["notifications"]) => void;
  lang: "English" | "አማርኛ";
  setLang: (lang: "English" | "አማርኛ") => void;
}

const permissionsList = [
  { label: "Create and edit courses", status: "Allowed", type: "allowed" as const },
  { label: "Manage modules and lessons", status: "Allowed", type: "allowed" as const },
  { label: "Grade assignments and quizzes", status: "Allowed", type: "allowed" as const },
  { label: "Schedule live classes", status: "Allowed", type: "allowed" as const },
  { label: "Message and moderate students", status: "Allowed", type: "allowed" as const },
  { label: "Submit courses for review", status: "Allowed", type: "allowed" as const },
  {
    label: "Publish course directly",
    status: "Restricted — requires Gemgami approval",
    type: "restricted" as const,
  },
];

export function SettingsTabContent({
  notifications,
  toggleNotif,
  lang,
  setLang,
}: SettingsTabContentProps) {
  return (
    <div className="space-y-6">
      {/* Notifications */}
      <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-4 shadow-xs">
        <h3 className="text-sm font-bold font-bricolage text-[#292907]">Notification preferences</h3>
        <div className="space-y-3">
          {[
            { key: "submissions", label: "Student assignment submissions" },
            { key: "reviews", label: "Course moderation & review updates" },
            { key: "reminders", label: "Upcoming live class reminders" },
            { key: "messages", label: "Direct student messages" },
            { key: "digest", label: "Weekly activity email digest" },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between text-xs font-medium text-[#38452E] cursor-pointer"
            >
              <span>{item.label}</span>
              <input
                type="checkbox"
                checked={notifications[item.key as keyof typeof notifications]}
                onChange={() => toggleNotif(item.key as keyof typeof notifications)}
                className="w-4 h-4 accent-[#30402C] cursor-pointer"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Language */}
      <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-3 shadow-xs">
        <h3 className="text-sm font-bold font-bricolage text-[#292907]">Display language</h3>
        <div className="flex gap-3">
          {(["English", "አማርኛ"] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                lang === l
                  ? "bg-[#30402C] text-white border-[#30402C]"
                  : "bg-white text-[#565950] border-[#E8E6DC] hover:bg-[#F6F7F0]"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Permissions */}
      <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-3 shadow-xs">
        <h3 className="text-sm font-bold font-bricolage text-[#292907]">Role & permissions</h3>
        <div className="space-y-2">
          {permissionsList.map((perm) => (
            <div
              key={perm.label}
              className="flex items-center justify-between py-2 border-b border-[#F2F1EA] last:border-0 text-xs"
            >
              <span className="text-[#565950] font-medium">{perm.label}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  perm.type === "allowed"
                    ? "bg-[#E0ECD7] text-[#477337]"
                    : "bg-[#F6E9C6] text-[#916818]"
                }`}
              >
                {perm.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
