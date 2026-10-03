"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  Camera,
  Loader2,
  ShieldCheck,
  CheckCircle2,
  Save,
  Mail,
  Phone,
  User as UserIcon,
  FileText,
  KeyRound,
} from "lucide-react";
import { toast } from "sonner";
import { useAuthStore } from "@/stores/authStore";

export function AdminProfileView() {
  const { user, uploadAvatar, updateProfile } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Parse name into first and last name
  const nameParts = (user?.name || "").trim().split(/\s+/);
  const initialFirstName = nameParts[0] || "";
  const initialLastName = nameParts.slice(1).join(" ") || "";

  const [firstName, setFirstName] = useState(initialFirstName);
  const [lastName, setLastName] = useState(initialLastName);
  const [phone, setPhone] = useState(user?.phone || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    user?.avatarUrl || user?.avatar || null
  );
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const fullName = `${firstName} ${lastName}`.trim() || user?.name || "Administrator";
  const userInitials =
    fullName
      .split(" ")
      .filter(Boolean)
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "AD";

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file (PNG, JPG, WebP)");
      return;
    }

    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);
    setIsUploadingPhoto(true);

    try {
      const uploadedUrl = await uploadAvatar(file);
      const finalUrl = uploadedUrl || localUrl;
      setPreviewUrl(finalUrl);
      toast.success("Profile photo uploaded to Cloudflare R2 successfully!");
    } catch (err: unknown) {
      console.error("Failed to upload avatar:", err);
      toast.error("Could not upload photo. Kept local preview.");
    } finally {
      setIsUploadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateProfile({
        firstName: firstName.trim(),
        first_name: firstName.trim(),
        lastName: lastName.trim(),
        last_name: lastName.trim(),
        phone: phone.trim() ? phone.trim() : (user?.phone ? null : undefined),
        bio: bio.trim(),
      });
      toast.success("Profile details updated successfully!");
    } catch (err: unknown) {
      console.error("Failed to save profile:", err);
      toast.error("Failed to update profile details.");
    } finally {
      setIsSaving(false);
    }
  };

  const effectiveAvatar = previewUrl || user?.avatarUrl || user?.avatar;

  return (
    <div className="space-y-6 max-w-6xl pb-10">
      {/* Top Header */}
      <div>
        <span className="text-[11px] font-bold tracking-wider text-[#7B8573] dark:text-[#A8AB9D] uppercase font-manrope">
          Admin Portal / Profile
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#1E281C] dark:text-[#ECE9DD] mt-1">
          Administrator Profile
        </h1>
        <p className="text-xs text-[#7A8272] dark:text-[#A8AB9D] font-manrope mt-0.5">
          Manage your administrator identity, Cloudflare R2 profile photo, and contact information.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: AVATAR CARD */}
        <div className="lg:col-span-4 bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl p-6 flex flex-col items-center text-center space-y-4 shadow-xs">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            onChange={handleFileChange}
          />

          <div className="relative group w-32 h-32 rounded-full overflow-hidden bg-[#263622] dark:bg-[#1E2E1A] text-white flex items-center justify-center font-bold text-3xl border-3 border-[#E8E6DC] dark:border-[#2D3528] shadow-md">
            {effectiveAvatar ? (
              <Image
                src={effectiveAvatar}
                alt={fullName}
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <span className="select-none tracking-wider text-[#E8EFE4]">
                {userInitials}
              </span>
            )}

            {/* Upload Overlay */}
            <div
              onClick={handleUploadClick}
              role="button"
              tabIndex={0}
              className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer text-white gap-1 backdrop-blur-xs"
            >
              <Camera className="w-5 h-5" />
              <span className="text-[10px] font-semibold">Change Photo</span>
            </div>

            {isUploadingPhoto && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-xs">
                <Loader2 className="w-7 h-7 text-white animate-spin" />
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleUploadClick}
            disabled={isUploadingPhoto}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[#D9D6C7] dark:border-[#384332] text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] hover:bg-[#F4F3ED] dark:hover:bg-[#253020] transition-colors cursor-pointer disabled:opacity-50"
          >
            <Camera className="w-3.5 h-3.5 text-[#5F6B56]" />
            {isUploadingPhoto ? "Uploading to R2..." : "Upload New Photo"}
          </button>

          <div className="space-y-1 w-full pt-1">
            <h2 className="text-base font-bold text-[#1E231B] dark:text-[#F3F5EE] truncate">
              {fullName}
            </h2>
            <p className="text-xs text-[#77796E] dark:text-[#9EA894] truncate">
              {user?.email}
            </p>
            <div className="pt-2 flex justify-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EEF4EC] dark:bg-[#233120] text-[#283C25] dark:text-[#A8C79C] text-xs font-semibold rounded-full border border-[#D5E2D1] dark:border-[#31452D]">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
                Super Administrator
              </span>
            </div>
          </div>

          <div className="w-full pt-3 border-t border-[#F0EFEA] dark:border-[#283222] text-left">
            <p className="text-[11px] text-[#78806F] dark:text-[#8D9682] leading-relaxed">
              Avatar photos are saved directly to Cloudflare R2 public bucket for fast CDN caching and synced with your system administrator account.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: PROFILE DETAILS FORM */}
        <div className="lg:col-span-8 bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl p-6 sm:p-7 space-y-6 shadow-xs">
          <div>
            <h2 className="text-base font-bold text-[#1E231B] dark:text-[#F3F5EE]">
              Personal Information
            </h2>
            <p className="text-xs text-[#78806F] dark:text-[#8D9682]">
              Update your name, contact phone, and administrative bio.
            </p>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] mb-1.5">
                  First Name
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-[#8C9382] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    placeholder="First name"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#D9D6C7] dark:border-[#384332] bg-white dark:bg-[#151C12] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-2 focus:ring-[#30402C]/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] mb-1.5">
                  Last Name
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-[#8C9382] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    placeholder="Last name"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#D9D6C7] dark:border-[#384332] bg-white dark:bg-[#151C12] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-2 focus:ring-[#30402C]/40"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8C9382] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    value={user?.email || ""}
                    disabled
                    className="w-full pl-9 pr-24 py-2 text-xs rounded-xl border border-[#E0DED4] dark:border-[#2F3729] bg-[#F7F6F0] dark:bg-[#182014] text-[#696F61] dark:text-[#8D9682] cursor-not-allowed"
                  />
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 text-[10px] font-bold text-[#2A5E2E] dark:text-[#88C08E]">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] mb-1.5">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#8C9382] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+251912345678"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#D9D6C7] dark:border-[#384332] bg-white dark:bg-[#151C12] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-2 focus:ring-[#30402C]/40"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#292907] dark:text-[#ECE9DD] mb-1.5">
                Bio & Administrator Notes
              </label>
              <div className="relative">
                <FileText className="w-4 h-4 text-[#8C9382] absolute left-3 top-3 pointer-events-none" />
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  placeholder="Tell other administrators and staff about your responsibilities..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#D9D6C7] dark:border-[#384332] bg-white dark:bg-[#151C12] text-[#292907] dark:text-[#ECE9DD] focus:outline-none focus:ring-2 focus:ring-[#30402C]/40 resize-none"
                />
              </div>
            </div>

            {/* Access & Security Snapshot */}
            <div className="p-4 rounded-xl bg-[#F8F7F0] dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2D3528] space-y-2">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-brand-gold" />
                <span className="text-xs font-bold text-[#1E231B] dark:text-[#F3F5EE]">
                  Administrator Role & System Scope
                </span>
              </div>
              <p className="text-[11px] text-[#77796E] dark:text-[#9EA894] leading-relaxed">
                As a Super Administrator, you have full privileges to configure global platform settings, invite and oversee instructors and staff, manage course approvals, issue certificates, and review system audit logs.
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#283C25] hover:bg-[#1E2E1C] text-white text-xs font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50"
              >
                {isSaving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
