"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface BasicInfoTabContentProps {
  courseId?: string;
  title: string;
  titleAmharic: string;
  description: string;
  prerequisites: string;
  targetAudience: string;
  seoTitle: string;
  seoKeywords: string;
  thumbnailUrl?: string | null;
  onThumbnailChange?: (url: string) => void;
  onTitleChange: (val: string) => void;
  onTitleAmharicChange: (val: string) => void;
  onDescriptionChange: (val: string) => void;
  onPrerequisitesChange: (val: string) => void;
  onTargetAudienceChange: (val: string) => void;
  onSeoTitleChange: (val: string) => void;
  onSeoKeywordsChange: (val: string) => void;
}

const MAX_THUMBNAIL_BYTES = 5 * 1024 * 1024;

export const BasicInfoTabContent = ({
  courseId,
  title,
  titleAmharic,
  description,
  prerequisites,
  targetAudience,
  seoTitle,
  seoKeywords,
  thumbnailUrl,
  onThumbnailChange,
  onTitleChange,
  onTitleAmharicChange,
  onDescriptionChange,
  onPrerequisitesChange,
  onTargetAudienceChange,
  onSeoTitleChange,
  onSeoKeywordsChange,
}: BasicInfoTabContentProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(thumbnailUrl ?? null);
  const [isUploading, setIsUploading] = useState(false);

  const previewSrc = previewUrl || thumbnailUrl || null;

  const handleReplaceClick = () => {
    if (!courseId) {
      toast.error("Save the course first — thumbnails attach to a saved course.");
      return;
    }
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !courseId) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error("Only JPG, PNG, or WebP images are allowed.");
      return;
    }
    if (file.size > MAX_THUMBNAIL_BYTES) {
      toast.error("Image must be 5MB or smaller.");
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch(`/api/teacher/courses/${courseId}/thumbnail`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        toast.error(data?.error || "Failed to upload the thumbnail. Please try again.", {
          duration: 6000,
        });
        return;
      }
      const url: string = data?.thumbnail ?? "";
      setPreviewUrl(url);
      onThumbnailChange?.(url);
      toast.success("Thumbnail updated.");
    } catch {
      toast.error("Failed to upload the thumbnail. Please try again.", { duration: 6000 });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column (2 Cols) */}
      <div className="lg:col-span-2 bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-5 shadow-xs">
        {/* Row 1: English Title & Amharic Title */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-[#38452E]">Course title (English)</Label>
            <Input
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Foundations of Qene Composition"
              className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-[#38452E]">Course title (አማርኛ)</Label>
            <Input
              value={titleAmharic}
              onChange={(e) => onTitleAmharicChange(e.target.value)}
              placeholder="የቅኔ ጥናት መሠረት"
              className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
            />
          </div>
        </div>

        {/* Short description */}
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">Short description</Label>
          <Textarea
            rows={4}
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            placeholder="An introduction to the structure, meter, and theological depth of Qene poetry composition."
            className="bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C] resize-none"
          />
        </div>

        {/* Prerequisites */}
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">Prerequisites</Label>
          <Input
            value={prerequisites}
            onChange={(e) => onPrerequisitesChange(e.target.value)}
            placeholder="Completion of ዜማ ቤት Level 2, basic Ge'ez literacy"
            className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>

        {/* Target audience */}
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">Target audience</Label>
          <Input
            value={targetAudience}
            onChange={(e) => onTargetAudienceChange(e.target.value)}
            placeholder="Deacons, choir members, and clergy trainees aged 15+"
            className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>
      </div>

      {/* Right Column (1 Col) */}
      <div className="bg-white border border-[#E8E6DC] rounded-2xl p-6 space-y-5 shadow-xs flex flex-col justify-between">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-[#38452E]">Thumbnail</Label>
            <div className="h-40 rounded-xl bg-[#233520] border border-[#C9D1B9] flex items-center justify-center relative overflow-hidden">
              {previewSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={previewSrc} alt="Course thumbnail" className="h-full w-full object-cover" />
              ) : (
                <span className="text-white/40 text-xs font-bold">Course Thumbnail</span>
              )}
              {isUploading && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Loader2 className="w-5 h-5 animate-spin text-white" />
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleReplaceClick}
              disabled={isUploading}
              className="w-full mt-2 py-2 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50 cursor-pointer flex items-center justify-center gap-1.5"
            >
              <ImagePlus className="w-4 h-4" />
              Replace image
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleFileChange}
            />
            <p className="text-[10px] text-[#A1A397]">JPG, PNG or WebP · max 5MB · 1280×720 recommended</p>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-[#38452E]">SEO title</Label>
            <Input
              value={seoTitle}
              onChange={(e) => onSeoTitleChange(e.target.value)}
              placeholder="Qene Composition Course | Gubae LMS"
              className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
            />
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-[#38452E]">SEO keywords</Label>
            <Input
              value={seoKeywords}
              onChange={(e) => onSeoKeywordsChange(e.target.value)}
              placeholder="qene, orthodox poetry, ge'ez"
              className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
