"use client";

import React, { useState } from "react";
import { X, Mic, Square, Loader2 } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { TeacherSubmission } from "@/lib/api/teacherApi";

interface GradeSubmissionModalProps {
  submission?: TeacherSubmission | null;
  assignmentTitle?: string;
  onClose: () => void;
  onSubmitGrade: (submissionId: string, score: number, feedback: string) => Promise<void>;
}

export function GradeSubmissionModal({
  submission,
  assignmentTitle = "Qene Meter Analysis",
  onClose,
  onSubmitGrade,
}: GradeSubmissionModalProps) {
  const [meterScore, setMeterScore] = useState<number>(3);
  const [theologyScore, setTheologyScore] = useState<number>(4);
  const [clarityScore, setClarityScore] = useState<number>(2);
  const [feedbackText, setFeedbackText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState("00:00");
  const [submitting, setSubmitting] = useState(false);

  const studentName = submission?.studentName || "Bereket Assefa";
  const initials =
    studentName
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "BA";

  const studentText =
    submission?.textBody ||
    "“The eight classical forms of Qene each carry distinct theological weight — Ge'ez meter demands precision in syllable count while preserving the depth of the wax-and-gold tradition...”";

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setRecordingTime("00:14");
    }
  };

  const handleSubmit = async () => {
    if (!submission?.id) {
      onClose();
      return;
    }
    setSubmitting(true);
    const totalScore = Math.round(((meterScore + theologyScore + clarityScore) / 12) * 100);
    await onSubmitGrade(submission.id, totalScore, feedbackText);
    setSubmitting(false);
    onClose();
  };

  const renderRubricRow = (label: string, value: number, onChange: (v: number) => void) => (
    <div className="grid grid-cols-1 sm:grid-cols-5 items-center gap-3 py-1">
      <span className="sm:col-span-1 text-xs font-semibold text-[#292907]">{label}</span>
      <div className="sm:col-span-4 grid grid-cols-4 gap-2.5">
        {[1, 2, 3, 4].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              value === num
                ? "bg-[#F6E9C6] border-[#E8D49E] text-[#292907] shadow-2xs font-extrabold"
                : "bg-white border-[#E8E6DC] text-[#77796E] hover:bg-[#FAF9F3]"
            }`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <ModalPortal onClose={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-scaleUp">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#EFEEE7] flex items-center justify-between shrink-0">
          <h2 className="text-xl font-bold font-bricolage text-[#292907]">
            Grade Submission
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 min-h-0">
          {/* Student Profile Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#526B43] text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
              {initials}
            </div>
            <div>
              <b className="text-sm font-bold text-[#292907] block leading-tight font-bricolage">
                {studentName}
              </b>
              <span className="text-xs text-[#77796E]">{assignmentTitle}</span>
            </div>
          </div>

          {/* Submission Quote Box */}
          <div className="p-4.5 rounded-2xl border border-[#E8E6DC] bg-[#FCFCFA] space-y-2">
            <p className="text-xs text-[#38452E] italic leading-relaxed font-serif">
              {studentText}
            </p>
            <div className="text-[11px] text-[#A1A397] font-medium pt-1">
              Submitted 2 hours ago · 412 words
            </div>
          </div>

          {/* Rubric Evaluation */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-[#292907]">Rubric evaluation</span>
              <div className="grid grid-cols-4 gap-2.5 text-center text-[#77796E] font-bold text-[11px] w-[calc(80%-12px)] sm:w-auto">
                <span className="w-12 text-center">1</span>
                <span className="w-12 text-center">2</span>
                <span className="w-12 text-center">3</span>
                <span className="w-12 text-center">4</span>
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              {renderRubricRow("Meter accuracy", meterScore, setMeterScore)}
              {renderRubricRow("Theological depth", theologyScore, setTheologyScore)}
              {renderRubricRow("Language clarity", clarityScore, setClarityScore)}
            </div>
          </div>

          {/* Written Feedback */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#292907] block">Written feedback</label>
            <textarea
              rows={3}
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Share written feedback with the student"
              className="w-full px-3.5 py-2.5 bg-white border border-[#E8E6DC] rounded-xl text-xs text-[#292907] focus:outline-none focus:ring-2 focus:ring-[#30402C] resize-none placeholder:text-[#A1A397]"
            />
          </div>

          {/* Voice Feedback */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#292907] block">Voice feedback</label>
            <div className="p-3.5 border border-[#E8E6DC] rounded-2xl bg-white flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleRecording}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white transition-all cursor-pointer ${
                    isRecording
                      ? "bg-[#A33A2C] animate-pulse"
                      : "bg-[#283C25] hover:bg-[#385233]"
                  }`}
                >
                  {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>

                {/* Simulated Audio Waveform */}
                <div className="flex items-center gap-1 text-[#D9A441] h-6">
                  {[12, 18, 24, 14, 28, 20, 16, 26, 12, 22, 18, 28, 14, 20, 16, 24, 18, 12].map(
                    (h, idx) => (
                      <span
                        key={idx}
                        className="w-0.5 rounded-full bg-[#D9A441]"
                        style={{ height: `${h}px` }}
                      />
                    )
                  )}
                </div>
              </div>

              <span className="text-xs text-[#77796E] font-mono font-medium">
                {isRecording ? "Recording..." : recordingTime}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 py-4 bg-[#FAFAF6] border-t border-[#EFEEE7] flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            className="px-5 py-2.5 bg-white border border-[#D8D8CC] text-[#38452E] font-bold text-xs rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
            onClick={onClose}
          >
            Save Draft
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmit}
            className="px-6 py-2.5 bg-[#283C25] text-white font-bold text-xs rounded-xl hover:bg-[#385233] transition-colors cursor-pointer shadow-xs flex items-center gap-1.5"
          >
            {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            Submit Grade
          </button>
        </div>
      </div>
    </ModalPortal>
  );
}
