"use client";

import React, { useState } from "react";

export function TeacherSettingsView() {
  const [mainTab, setMainTab] = useState<"Profile" | "Settings">("Profile");

  // --- SETTINGS STATE ---
  const [notifications, setNotifications] = useState({
    submissions: true,
    reviews: true,
    reminders: true,
    messages: true,
    digest: false,
  });
  const [lang, setLang] = useState<"English" | "አማርኛ">("English");

  const toggleNotif = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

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

  // --- PROFILE STATE ---
  const [profileTab, setProfileTab] = useState<"Teacher Information" | "Subjects" | "Availability">(
    "Teacher Information"
  );
  const [saved, setSaved] = useState(false);
  const [subjects, setSubjects] = useState(["ቅኔ ቤት", "Ge’ez Language", "ዜማ ቤት"]);

  const removeSubject = (sub: string) => {
    setSubjects((prev) => prev.filter((s) => s !== sub));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER SECTION */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            Settings & Profile
          </h1>
          <p className="text-xs text-[#77796E] mt-1">
            Manage your personal information, permissions, and preferences.
          </p>
        </div>
        
        {mainTab === "Profile" && (
          <button
            type="button"
            className="px-5 py-2.5 bg-[#30402C] text-white font-bold text-xs rounded-lg hover:bg-[#42563A] transition-colors cursor-pointer"
            onClick={handleSave}
          >
            {saved ? "✓ Saved" : "Save Changes"}
          </button>
        )}
      </section>

      {/* TOP LEVEL TABS */}
      <div className="border-b border-[#E8E6DC] flex gap-6 text-sm font-semibold mb-6">
        {(["Profile", "Settings"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            className={`pb-3 transition-colors cursor-pointer ${
              mainTab === tab
                ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                : "text-[#77796E] hover:text-[#292907]"
            }`}
            onClick={() => setMainTab(tab)}
          >
            {tab === "Settings" ? "Permissions & Preferences" : "Profile Details"}
          </button>
        ))}
      </div>

      {/* ── PROFILE TAB CONTENT ── */}
      {mainTab === "Profile" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
          {/* LEFT COLUMN: AVATAR CARD */}
          <div className="bg-white border border-[#E8E6DC] rounded-xl p-6 flex flex-col items-center text-center space-y-4">
            <div className="w-24 h-24 rounded-full bg-[#293728] text-white font-bold text-2xl flex items-center justify-center shadow-inner">
              አማ
            </div>
            <div>
              <h2 className="text-lg font-bold font-bricolage text-[#292907]">Dawit Tesfaye</h2>
              <p className="text-xs text-[#77796E] mt-0.5">Teacher · ቅኔ ቤት & Ge’ez Language</p>
            </div>
            <button
              type="button"
              className="w-full py-2 px-4 border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Change photo
            </button>
          </div>

          {/* RIGHT COLUMN: FORM CARD */}
          <div className="lg:col-span-2 bg-white border border-[#E8E6DC] rounded-xl p-6 space-y-6">
            {/* PROFILE INNER TABS */}
            <div className="border-b border-[#E8E6DC] flex gap-6 text-xs font-semibold">
              {(["Teacher Information", "Subjects", "Availability"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`pb-3 transition-colors cursor-pointer ${
                    profileTab === tab
                      ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                      : "text-[#77796E] hover:text-[#292907]"
                  }`}
                  onClick={() => setProfileTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* FORM FIELDS */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#292907] mb-1">Full name</label>
                  <input
                    type="text"
                    defaultValue="Dawit Tesfaye"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DCDED2] rounded-lg text-xs text-[#292907] focus:outline-none focus:border-[#30402C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#292907] mb-1">Phone</label>
                  <input
                    type="text"
                    defaultValue="+251 91 234 5678"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DCDED2] rounded-lg text-xs text-[#292907] focus:outline-none focus:border-[#30402C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#292907] mb-1">Email</label>
                  <input
                    type="email"
                    defaultValue="mekdes.alemu@gubaelms.et"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DCDED2] rounded-lg text-xs text-[#292907] focus:outline-none focus:border-[#30402C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#292907] mb-1">
                    Ordination / Title
                  </label>
                  <input
                    type="text"
                    defaultValue="Merigeta"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#DCDED2] rounded-lg text-xs text-[#292907] focus:outline-none focus:border-[#30402C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#292907] mb-1">Bio</label>
                <textarea
                  defaultValue="Senior teacher of Qene composition with 18 years of experience in ቅኔ ቤት, trained at Debre Tabor."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#DCDED2] rounded-lg text-xs text-[#292907] h-20 resize-none focus:outline-none focus:border-[#30402C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#292907] mb-1.5">
                  Subjects taught
                </label>
                <div className="flex flex-wrap items-center gap-2 p-2.5 bg-white border border-[#DCDED2] rounded-lg min-h-[46px]">
                  {subjects.map((sub) => (
                    <span
                      key={sub}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F5F6EE] border border-[#E0E2D4] text-[#292907] text-xs font-medium rounded-full"
                    >
                      {sub}
                      <button
                        type="button"
                        className="text-[#77796E] hover:text-[#292907] font-bold text-sm leading-none cursor-pointer"
                        onClick={() => removeSubject(sub)}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SETTINGS TAB CONTENT ── */}
      {mainTab === "Settings" && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 animate-fadeIn">
          {/* LEFT COLUMN: YOUR PERMISSIONS (3 COLS) */}
          <div className="lg:col-span-3 bg-white border border-[#E8E6DC] rounded-xl p-6 space-y-5">
            <div>
              <h2 className="text-base font-bold font-bricolage text-[#292907]">Your Permissions</h2>
              <p className="text-xs text-[#77796E] mt-1 leading-relaxed">
                As a Teacher, publication is reviewed by the Gemgami / Content Moderation Committee before going live.
              </p>
            </div>

            <div className="divide-y divide-[#EFEEE7]">
              {permissionsList.map((item, idx) => (
                <div key={idx} className="py-3 flex justify-between items-center gap-4 text-xs">
                  <span className="font-semibold text-[#292907]">{item.label}</span>
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-extrabold whitespace-nowrap ${
                      item.type === "allowed"
                        ? "bg-[#E0ECD7] text-[#477337]"
                        : "bg-[#FCE8E6] text-[#C53B34]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: NOTIFICATION PREFERENCES & LANGUAGE (2 COLS) */}
          <div className="lg:col-span-2 space-y-6">
            {/* NOTIFICATION PREFERENCES */}
            <div className="bg-white border border-[#E8E6DC] rounded-xl p-6 space-y-5">
              <h2 className="text-base font-bold font-bricolage text-[#292907]">
                Notification Preferences
              </h2>

              <div className="space-y-4 text-xs">
                {[
                  { label: "New submissions", key: "submissions" as const },
                  { label: "Course review updates", key: "reviews" as const },
                  { label: "Live class reminders", key: "reminders" as const },
                  { label: "Student messages", key: "messages" as const },
                  { label: "Weekly analytics digest", key: "digest" as const },
                ].map((item) => {
                  const isChecked = notifications[item.key];
                  return (
                    <div key={item.key} className="flex items-center justify-between py-1">
                      <span className="text-[#292907] font-medium">{item.label}</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isChecked}
                        className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer flex items-center ${
                          isChecked ? "bg-[#30402C]" : "bg-gray-200"
                        }`}
                        onClick={() => toggleNotif(item.key)}
                      >
                        <span
                          className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform transform ${
                            isChecked ? "translate-x-5" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* LANGUAGE SECTION */}
              <div className="pt-4 border-t border-[#EFEEE7] space-y-3">
                <h3 className="text-xs font-bold text-[#292907]">Language</h3>
                <div className="flex gap-2">
                  {(["English", "አማርኛ"] as const).map((l) => (
                    <button
                      key={l}
                      type="button"
                      className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                        lang === l
                          ? "bg-[#E2E6D5] text-[#292907] border border-[#C5CCB0]"
                          : "bg-[#FBFAF5] border border-[#E8E6DC] text-[#77796E] hover:bg-white"
                      }`}
                      onClick={() => setLang(l)}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
