"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Camera, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuthStore } from "@/stores/authStore";

interface TeacherAvatarCardProps {
  fullName: string;
  subtitle: string;
  avatarUrl?: string;
  onAvatarChange?: (url: string) => void;
}

export function TeacherAvatarCard({
  fullName,
  subtitle,
  avatarUrl,
  onAvatarChange,
}: TeacherAvatarCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(avatarUrl || null);
  const { uploadAvatar } = useAuthStore();

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Instant local preview
    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);
    setIsUploading(true);

    try {
      const uploadedUrl = await uploadAvatar(file);
      const finalUrl = uploadedUrl || localUrl;
      setPreviewUrl(finalUrl);
      onAvatarChange?.(finalUrl);
      toast.success("Profile photo updated successfully!");
    } catch (err: unknown) {
      console.error("Failed to upload photo:", err);
      toast.error("Could not upload photo. Using local preview.");
    } finally {
      setIsUploading(false);
      // Reset input so same file can be chosen again if needed
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const effectiveAvatar = previewUrl || avatarUrl;

  return (
    <div className="bg-white dark:bg-[#1A2117] border border-[#E8E6DC] dark:border-[#2D3528] rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center space-y-4 shadow-xs">
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Avatar Circle */}
      <div className="relative w-28 h-28 rounded-full overflow-hidden bg-[#263622] dark:bg-[#1E2E1A] text-white flex items-center justify-center font-bold text-3xl border-2 border-[#E8E6DC] dark:border-[#2D3528] shadow-xs">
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
            አማ
          </span>
        )}

        {/* Upload Overlay Spinner */}
        {isUploading && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-xs">
            <Loader2 className="w-6 h-6 text-white animate-spin" />
          </div>
        )}
      </div>

      {/* Name and Subtitle */}
      <div className="space-y-1">
        <h2 className="text-base sm:text-lg font-bold text-[#1E231B] dark:text-[#F3F5EE] tracking-tight">
          {fullName}
        </h2>
        <p className="text-xs text-[#77796E] dark:text-[#9EA894]">
          {subtitle}
        </p>
      </div>

      {/* Change Photo Button */}
      <button
        type="button"
        onClick={handleButtonClick}
        disabled={isUploading}
        className="w-full py-2.5 px-4 rounded-xl border border-[#E8E6DC] dark:border-[#384333] bg-white dark:bg-[#20291B] text-xs font-semibold text-[#292907] dark:text-[#E8EBE3] hover:bg-[#F8F7F0] dark:hover:bg-[#263220] transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
      >
        <Camera className="w-3.5 h-3.5 text-[#77796E] dark:text-[#9EA894]" />
        {isUploading ? "Uploading..." : "Change photo"}
      </button>
    </div>
  );
}
