"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Check, AlertCircle, Save, Camera, Loader2 } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";
import { extractErrorMessage } from "@/lib/utils";
import type { User } from "@/types/auth";

export function ProfileForm({ user }: { user: User }) {
  const { updateProfile, uploadAvatar } = useAuthStore();
  const { language } = useI18n();
  const isAm = language === "am";
  const fileRef = useRef<HTMLInputElement>(null);

  const parts = (user.name || "").trim().split(/\s+/);
  const [firstName, setFirstName] = useState(parts[0] || "");
  const [lastName, setLastName] = useState(parts.slice(1).join(" ") || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [baptismalName, setBaptismalName] = useState(user.baptismalName || "");
  const [bio, setBio] = useState(user.bio || "");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const localUrl = URL.createObjectURL(file);
    setAvatarPreview(localUrl);
    setIsUploading(true);
    setFeedback(null);
    try {
      const uploadedUrl = await uploadAvatar(file);
      if (uploadedUrl) setAvatarPreview(uploadedUrl);
      setFeedback({ text: isAm ? "የመገለጫ ምስል በተሳካ ሁኔታ ተቀይሯል!" : "Profile photo updated successfully!", error: false });
    } catch {
      setFeedback({ text: isAm ? "ምስሉን ማስተላለፍ አልተሳካም" : "Failed to upload photo to storage", error: true });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setFeedback(null);
    try {
      await updateProfile({ firstName, lastName, phone, bio, baptismalName });
      setFeedback({ text: isAm ? "መገለጫው ተስተካክሏል!" : "Profile updated successfully!", error: false });
    } catch (err: unknown) {
      setFeedback({ text: extractErrorMessage(err, isAm ? "ማስተካከል አልተሳካም" : "Failed to update profile"), error: true });
    } finally {
      setIsSaving(false);
    }
  };

  const currentAvatar = avatarPreview || user.avatarUrl || user.avatar;
  const initials = (firstName[0] || "U") + (lastName[0] || "");

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {feedback && (
        <div className={`p-3.5 rounded-xl text-xs flex items-center gap-2 ${feedback.error ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"}`}>
          {feedback.error ? <AlertCircle className="w-4 h-4 shrink-0" /> : <Check className="w-4 h-4 shrink-0" />}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="p-6 rounded-2xl bg-white dark:bg-[#182015] border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 shadow-2xs flex items-center gap-5">
        <div className="relative group w-18 h-18 rounded-full overflow-hidden bg-[#20271B] text-white flex items-center justify-center font-bold text-lg border-2 border-[#D9A441]/40 shrink-0">
          {currentAvatar ? (
            <Image src={currentAvatar} alt={user.name || "Avatar"} fill unoptimized className="object-cover" />
          ) : (
            <span>{initials.toUpperCase()}</span>
          )}
          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileRef.current?.click()}
            className="absolute inset-0 bg-black/50 text-white flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer disabled:opacity-75"
          >
            {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Camera className="w-5 h-5" />}
          </button>
        </div>
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-[#1A2016] dark:text-[#ECF0E7]">{isAm ? "የመገለጫ ምስል" : "Profile Picture"}</h4>
          <p className="text-[11px] text-[#707669] dark:text-[#A4AB9D]">{isAm ? "PNG፣ JPG እስከ 5MB" : "PNG or JPG up to 5MB (stored on Cloudflare R2)"}</p>
          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileRef.current?.click()}
            className="text-[11px] font-semibold text-[#30402C] dark:text-[#A3B88C] hover:underline cursor-pointer disabled:opacity-50"
          >
            {isUploading ? (isAm ? "በመጫን ላይ..." : "Uploading...") : (isAm ? "ምስል ቀይር" : "Upload New Photo")}
          </button>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white dark:bg-[#182015] border border-[#E8E6DC]/70 dark:border-[#2A3624]/60 shadow-2xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7] block mb-1">{isAm ? "የመጀመሪያ ስም" : "First Name"}</label>
            <input type="text" required value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#FAFBF5] dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7] focus:outline-hidden" />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7] block mb-1">{isAm ? "የአባት ስም" : "Last Name"}</label>
            <input type="text" required value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#FAFBF5] dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7] focus:outline-hidden" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7] block mb-1">{isAm ? "ኢሜይል" : "Email"}</label>
            <input type="email" readOnly disabled value={user.email || ""} className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-100 dark:bg-[#10140D] border border-[#E8E6DC] text-gray-500 cursor-not-allowed" />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7] block mb-1">{isAm ? "ስልክ ቁጥር" : "Phone Number"}</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+251 9..." className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#FAFBF5] dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7] focus:outline-hidden" />
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7] block mb-1">{isAm ? "የክርስትና ስም" : "Baptismal Name"}</label>
          <input type="text" value={baptismalName} onChange={(e) => setBaptismalName(e.target.value)} placeholder="e.g. ወልደ ገብርኤል" className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#FAFBF5] dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7] focus:outline-hidden" />
        </div>
        <div>
          <label className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7] block mb-1">{isAm ? "ስለ እርስዎ አጭር መረጃ" : "Bio / Theological Background"}</label>
          <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Share a few words about your learning interests..." className="w-full px-3.5 py-2 text-xs rounded-xl bg-[#FAFBF5] dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7] focus:outline-hidden resize-none" />
        </div>
        <button type="submit" disabled={isSaving} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#30402C] text-white hover:bg-[#3D5238] transition shadow-2xs">
          <Save className="w-4 h-4 text-[#D9A441]" />
          {isSaving ? (isAm ? "በመመዝገብ ላይ..." : "Saving...") : (isAm ? "ለውጦችን መዝግብ" : "Save Changes")}
        </button>
      </div>
    </form>
  );
}
