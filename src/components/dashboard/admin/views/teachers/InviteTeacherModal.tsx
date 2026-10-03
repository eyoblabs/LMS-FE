"use client";

import React, { useState } from "react";
import { X, UserPlus, Mail, Phone, GraduationCap, BookOpen, Loader2 } from "lucide-react";
import { useAdminTeachersStore } from "@/stores/admin/useAdminTeachersStore";
import { useI18n } from "@/i18n";

export function InviteTeacherModal() {
  const isInviteOpen = useAdminTeachersStore((s) => s.isInviteOpen);
  const closeInvite = useAdminTeachersStore((s) => s.closeInvite);
  const inviteTeacher = useAdminTeachersStore((s) => s.inviteTeacher);

  const [name, setName] = useState("");
  const [ordinationTitle, setOrdinationTitle] = useState("Kesis");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Ge'ez & Orthodox Theology");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useI18n();

  if (!isInviteOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setIsSubmitting(true);
    const success = await inviteTeacher({
      name: name.trim(),
      ordinationTitle,
      email: email.trim(),
      phone: phone.trim() || undefined,
      subjectsTaught: subject.trim() ? [subject.trim()] : undefined,
    });
    setIsSubmitting(false);

    if (success) {
      setName("");
      setEmail("");
      setPhone("");
    }
  };

  const inputClass = "w-full px-3 py-2 bg-[#F6F5F0] dark:bg-[#222E1E] border border-[#E0DED4] dark:border-[#2F3D28] rounded-xl text-xs text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-1 focus:ring-[#30402C]";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs font-manrope">
      <div className="bg-white dark:bg-[#1C2618] border border-[#E8E6DC] dark:border-[#2D3A26] rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-5 border-b border-[#EBE8DC] dark:border-[#2C3826]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#EAF1E7] dark:bg-[#253520] text-[#2C5228] dark:text-[#A9DEA5]">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD]">{t("adminTeachers.invite.title")}</h3>
              <p className="text-xs text-[#7A8272] dark:text-[#9DA694]">{t("adminTeachers.invite.subtitle")}</p>
            </div>
          </div>
          <button type="button" onClick={closeInvite} className="p-1.5 rounded-lg text-[#7A8272] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-1">
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminTeachers.invite.titleField")}</label>
              <select value={ordinationTitle} onChange={(e) => setOrdinationTitle(e.target.value)} className={inputClass}>
                <option value="Kesis">Kesis</option>
                <option value="Megabe Haddis">Megabe Haddis</option>
                <option value="Melake Genet">Melake Genet</option>
                <option value="Liqe Tebebt">Liqe Tebebt</option>
                <option value="Deacon">Deacon</option>
                <option value="Dr.">Dr.</option>
                <option value="Scholar">Scholar</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminTeachers.invite.fullName")}</label>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder={t("adminTeachers.invite.namePlaceholder")} className={inputClass} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminTeachers.invite.email")}</label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("adminTeachers.invite.emailPlaceholder")} className={`${inputClass} pl-9`} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminTeachers.invite.phone")}</label>
              <div className="relative">
                <Phone className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t("adminTeachers.invite.phonePlaceholder")} className={`${inputClass} pl-9`} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1E281C] dark:text-[#ECE9DD] mb-1">{t("adminTeachers.invite.subjectArea")}</label>
              <div className="relative">
                <BookOpen className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8272]" />
                <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder={t("adminTeachers.invite.subjectPlaceholder")} className={`${inputClass} pl-9`} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#EBE8DC] dark:border-[#2C3826]">
            <button type="button" onClick={closeInvite} className="px-3.5 py-2 text-xs font-semibold text-[#7A8272] hover:text-[#1E281C] dark:hover:text-[#ECE9DD] transition-colors cursor-pointer">
              {t("adminTeachers.invite.cancel")}
            </button>
            <button type="submit" disabled={isSubmitting || !name || !email} className="px-4 py-2 bg-[#30402C] hover:bg-[#3D5238] disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer">
              {isSubmitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <UserPlus className="w-3.5 h-3.5" />}
              {isSubmitting ? t("adminTeachers.invite.inviting") : t("adminTeachers.invite.send")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
