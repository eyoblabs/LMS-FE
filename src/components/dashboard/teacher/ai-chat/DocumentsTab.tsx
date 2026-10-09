"use client";

import React, { useState } from "react";
import { Plus, FileText, X, Loader2 } from "lucide-react";
import { useTeacherAiDocumentsStore } from "@/stores/teacher";

const documentStatusStyles: Record<string, string> = {
  active: "bg-[#E0ECD7] text-[#477337]",
  processing: "bg-[#FBF0D9] text-[#8C6B22]",
  pending: "bg-[#EBEAE4] text-[#6C6C64]",
  failed: "bg-[#F8E3E3] text-[#A33A2C]",
};

export function DocumentsTab() {
  const {
    documents,
    isLoading,
    isUploading,
    fetchDocuments,
    uploadDocument,
    updateDocument,
    deleteDocument,
  } = useTeacherAiDocumentsStore();

  const [uploadOpen, setUploadOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [language, setLanguage] = useState("Amharic");
  const [file, setFile] = useState<File | null>(null);

  const handleUpload = async () => {
    if (!file || !title.trim()) return;
    const ok = await uploadDocument({ file, title: title.trim(), author: author.trim(), language });
    if (ok) {
      setTitle("");
      setAuthor("");
      setFile(null);
      setUploadOpen(false);
      fetchDocuments();
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 bg-[#FCFBF7] dark:bg-[#121610] space-y-3 min-h-0 relative">
      <div className="flex items-center justify-between">
        <div>
          <b className="text-xs font-bricolage text-[#292907] dark:text-[#ECE9DD] block">Approved sources</b>
          <span className="text-[10px] text-[#77796E] dark:text-[#A0A896]">Documents the AI cites from.</span>
        </div>
        <button
          type="button"
          onClick={() => setUploadOpen(true)}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-[#30402C] dark:bg-[#3D5237] text-white text-[11px] font-bold rounded-lg hover:bg-[#42563A] dark:hover:bg-[#4C6645] transition-colors cursor-pointer"
        >
          <Plus className="w-3 h-3" />
          Add doc
        </button>
      </div>

      {isLoading && (
        <div className="flex justify-center py-6">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#30402C] dark:border-[#D9A441] border-t-transparent" />
        </div>
      )}

      {documents.length === 0 && !isLoading ? (
        <div className="p-6 text-center text-xs text-[#77796E] dark:text-[#A0A896]">No documents uploaded yet.</div>
      ) : (
        <div className="space-y-2">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="p-2.5 bg-white dark:bg-[#1C2518] border border-[#E8E6DC] dark:border-[#283522] rounded-xl flex items-center gap-2.5 hover:border-[#D6DCBF] dark:hover:border-[#384732] transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-[#E6EAD7] dark:bg-[#283522] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-[#30402C] dark:text-[#E2C068]" />
              </div>
              <div className="flex-1 min-w-0">
                <b className="text-[11px] text-[#292907] dark:text-[#ECE9DD] block truncate">{doc.title}</b>
                <span className="text-[10px] text-[#A1A397] dark:text-[#8C9384] block truncate">
                  {doc.author || "Unknown"} · {doc.language}
                </span>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[9px] font-bold capitalize ${
                  documentStatusStyles[doc.status] || documentStatusStyles.pending
                }`}
              >
                {doc.status}
              </span>
              <button
                type="button"
                onClick={() => updateDocument(doc.id, { is_active: !doc.isActive })}
                className={`px-2 py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${
                  doc.isActive
                    ? "bg-[#E0ECD7] dark:bg-[#2D4226] text-[#477337] dark:text-[#90C280] hover:bg-[#D4E5C8]"
                    : "bg-[#EBEAE4] dark:bg-[#252F21] text-[#6C6C64] dark:text-[#9EA894] hover:bg-[#DFDEDA]"
                }`}
              >
                {doc.isActive ? "Active" : "Off"}
              </button>
              <button
                type="button"
                onClick={() => deleteDocument(doc.id)}
                className="p-1.5 text-[#A33A2C] dark:text-[#E57373] hover:bg-[#F8E3E3] dark:hover:bg-[#3D1E1B] rounded-md transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* UPLOAD MODAL */}
      {uploadOpen && (
        <div className="absolute inset-0 z-10 modal-backdrop bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#182015] border border-[#E8E6DC] dark:border-[#283522] rounded-2xl shadow-2xl w-full max-w-sm p-5 animate-scaleUp">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-[#66705B] dark:text-[#A0A896] uppercase block">
                  Knowledge base
                </span>
                <h3 className="text-base font-bold font-bricolage text-[#292907] dark:text-[#ECE9DD]">Upload document</h3>
              </div>
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-[#38452E] dark:text-[#C4C9BD] mb-1">Title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. The Book of Psalms"
                  className="w-full px-3 py-2 border border-[#E8E6DC] dark:border-[#283522] rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#5F8744] bg-white dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#38452E] dark:text-[#C4C9BD] mb-1">Author / source</label>
                <input
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Optional"
                  className="w-full px-3 py-2 border border-[#E8E6DC] dark:border-[#283522] rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#5F8744] bg-white dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#38452E] dark:text-[#C4C9BD] mb-1">Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E8E6DC] dark:border-[#283522] rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#5F8744] bg-white dark:bg-[#121610] text-[#292907] dark:text-[#ECE9DD]"
                >
                  <option>Amharic</option>
                  <option>Ge&apos;ez</option>
                  <option>English</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#38452E] dark:text-[#C4C9BD] mb-1">File (PDF or TXT)</label>
                <input
                  type="file"
                  accept=".pdf,.txt"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="w-full text-[11px] text-[#77796E] dark:text-[#A0A896] file:mr-2 file:px-2.5 file:py-1.5 file:rounded-md file:border-0 file:bg-[#E6EAD7] dark:file:bg-[#283522] file:text-[#35462C] dark:file:text-[#ECE9DD] file:text-[11px] file:font-bold"
                />
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setUploadOpen(false)}
                  className="px-3 py-2 border border-[#D8D8CC] dark:border-[#283522] rounded-lg text-[11px] font-bold text-[#38452E] dark:text-[#C4C9BD] hover:bg-gray-50 dark:hover:bg-[#1C2518] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={!title.trim() || !file || isUploading}
                  className="flex items-center gap-1.5 px-3 py-2 bg-[#30402C] dark:bg-[#3D5237] text-white rounded-lg text-[11px] font-bold hover:bg-[#42563A] dark:hover:bg-[#4C6645] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isUploading && <Loader2 className="w-3 h-3 animate-spin" />}
                  Upload
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
