"use client";

import React, { useState } from "react";
import { X, Send } from "lucide-react";
import axiosInstance from "@/lib/axios";

interface NewDiscussionModalProps {
  courseId: string;
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export function NewDiscussionModal({ courseId, isOpen, onClose, onCreated }: NewDiscussionModalProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim() || !courseId) return;
    setIsSubmitting(true);
    setError("");
    try {
      await axiosInstance.post(`/api/student/courses/${courseId}/forums/threads`, {
        title: title.trim(),
        body: body.trim(),
      });
      setTitle("");
      setBody("");
      onCreated();
      onClose();
    } catch {
      setError("Failed to create discussion thread. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#1A2217] border border-[#E8E6DC] dark:border-[#2A3624] p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#1A2016] dark:text-[#ECF0E7]">Start New Discussion</h3>
          <button onClick={onClose} className="p-1 rounded-lg text-[#707669] hover:bg-[#F5F4EE] dark:hover:bg-[#2A3624]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && <p className="text-xs text-red-600 bg-red-50 dark:bg-red-950/40 p-2.5 rounded-lg">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7] block mb-1">Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Question on Chapter 3 Zema notations"
              className="w-full px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7] focus:outline-hidden focus:ring-2 focus:ring-[#30402C]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#1A2016] dark:text-[#ECF0E7] block mb-1">Details / Question</label>
            <textarea
              required
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Provide background, liturgical citations or specific context..."
              className="w-full px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-[#151C12] border border-[#E8E6DC] dark:border-[#2A3624] text-[#1A2016] dark:text-[#ECF0E7] focus:outline-hidden focus:ring-2 focus:ring-[#30402C] resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-[#707669] hover:bg-[#F5F4EE] dark:hover:bg-[#2A3624]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !title.trim() || !body.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#30402C] text-white hover:bg-[#3D5238] disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              {isSubmitting ? "Posting..." : "Post Discussion"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
