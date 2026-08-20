"use client";

import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UploadCloud } from "lucide-react";

interface Step5MediaSeoProps {
  seoTitle: string;
  seoKeywords: string;
  seoDescription: string;
  onChange: (key: string, value: string) => void;
}

export function Step5MediaSeo({
  seoTitle,
  seoKeywords,
  seoDescription,
  onChange,
}: Step5MediaSeoProps) {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  return (
    <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
      {/* Upload banner dropzone */}
      <label className="border-2 border-dashed border-[#C9D1B9] rounded-2xl p-6 bg-[#FCFCFA] hover:bg-[#F4F6ED] transition-colors cursor-pointer flex flex-col items-center justify-center text-center space-y-2">
        <div className="w-12 h-12 rounded-full bg-[#E0ECD7] text-[#477337] flex items-center justify-center">
          <UploadCloud className="w-6 h-6" />
        </div>
        <div>
          <p className="text-xs font-bold text-[#292907]">
            {fileName ? (
              <span className="text-[#477337]">Selected: {fileName}</span>
            ) : (
              <>
                Drag and drop an image, or <span className="text-[#477337] underline">browse files</span>
              </>
            )}
          </p>
          <p className="text-[11px] text-[#77796E] mt-0.5">
            Recommended 1280×720px · JPG or PNG · Max 5MB
          </p>
        </div>
        <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
      </label>

      {/* SEO Title & Keywords */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">SEO title</Label>
          <Input
            value={seoTitle}
            onChange={(e) => onChange("seoTitle", e.target.value)}
            placeholder="Shown in search results"
            className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-bold text-[#38452E]">SEO keywords</Label>
          <Input
            value={seoKeywords}
            onChange={(e) => onChange("seoKeywords", e.target.value)}
            placeholder="qene, orthodox, poetry, ge'ez"
            className="h-10 bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C]"
          />
        </div>
      </div>

      {/* SEO meta description */}
      <div className="space-y-1.5">
        <Label className="text-xs font-bold text-[#38452E]">SEO meta description</Label>
        <Textarea
          rows={3}
          value={seoDescription}
          onChange={(e) => onChange("seoDescription", e.target.value)}
          placeholder="A concise summary for search engines and social sharing"
          className="bg-[#FCFCFA] border-[#C9D1B9] text-xs font-medium focus-visible:ring-[#30402C] resize-none"
        />
      </div>
    </div>
  );
}
