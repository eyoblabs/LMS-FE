"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  X,
  Loader2,
  Mic,
  AlertTriangle,
  Play,
  FileAudio,
  Square,
  RotateCcw,
  Upload,
  CheckCircle2,
} from "lucide-react";
import { TeacherModal } from "@/data/data";
import { useTeacherAudioStore } from "@/stores/teacher";
import { ModalPortal } from "@/components/ui/modal";
import { AudioSubmission } from "@/types/teacher";
import { useI18n } from "@/i18n";
import { TeacherAudioSubmissionsSkeleton } from "./TeacherDashboardSkeleton";

interface TeacherAudioFeedbackViewProps {
  onOpenModal?: (modal: TeacherModal) => void;
}

const statusStyles: Record<string, string> = {
  pending: "bg-[#F6E9C6] text-[#916818]",
  uploaded: "bg-[#EBEAE4] text-[#6C6C64]",
  under_review: "bg-[#E0ECD7] text-[#477337]",
  graded: "bg-[#E0ECD7] text-[#477337]",
  rejected: "bg-[#F8E3E3] text-[#A33A2C]",
};

export function TeacherAudioFeedbackView({}: TeacherAudioFeedbackViewProps) {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<"all" | "graded" | "pending">("all");
  const [feedbackFor, setFeedbackFor] = useState<AudioSubmission | null>(null);
  const [grade, setGrade] = useState("");
  const [notes, setNotes] = useState("");
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  // Live Microphone Voice Recording States
  const [audioInputMode, setAudioInputMode] = useState<"record" | "upload">("record");
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [audioPreviewUrl, setAudioPreviewUrl] = useState<string | null>(null);
  const [recorderError, setRecorderError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  const {
    assignments,
    submissions,
    isLoading,
    error,
    fetchAssignments,
    fetchSubmissions,
    submitFeedback,
  } = useTeacherAudioStore();

  useEffect(() => {
    fetchAssignments();
    fetchSubmissions();
  }, [fetchAssignments, fetchSubmissions]);

  // Clean up object URLs and active mic streams on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (audioPreviewUrl) {
        URL.revokeObjectURL(audioPreviewUrl);
      }
    };
  }, [audioPreviewUrl]);

  const filtered = submissions.filter((s) => {
    if (activeTab === "graded") return s.status === "graded";
    if (activeTab === "pending") return s.status !== "graded";
    return true;
  });

  const discardRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioPreviewUrl) {
      URL.revokeObjectURL(audioPreviewUrl);
      setAudioPreviewUrl(null);
    }
    setIsRecording(false);
    setRecordingDuration(0);
    setAudioFile(null);
    setRecorderError(null);
  }, [audioPreviewUrl]);

  const startRecording = useCallback(async () => {
    try {
      setRecorderError(null);
      discardRecording();

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Select supported audio MIME type
      let mimeType = "audio/webm;codecs=opus";
      if (typeof MediaRecorder !== "undefined") {
        if (!MediaRecorder.isTypeSupported(mimeType)) {
          if (MediaRecorder.isTypeSupported("audio/webm")) {
            mimeType = "audio/webm";
          } else if (MediaRecorder.isTypeSupported("audio/mp4")) {
            mimeType = "audio/mp4";
          } else {
            mimeType = "";
          }
        }
      }

      const mr = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      mediaRecorderRef.current = mr;
      const chunks: Blob[] = [];

      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      mr.onstop = () => {
        const finalType = mr.mimeType || "audio/webm";
        const blob = new Blob(chunks, { type: finalType });
        const ext = finalType.includes("mp4") ? "mp4" : "webm";
        const file = new File([blob], `voice-feedback-${Date.now()}.${ext}`, { type: finalType });
        const url = URL.createObjectURL(blob);

        setAudioFile(file);
        setAudioPreviewUrl(url);

        if (streamRef.current) {
          streamRef.current.getTracks().forEach((t) => t.stop());
          streamRef.current = null;
        }
      };

      mr.start(100);
      startTimeRef.current = Date.now();
      setIsRecording(true);
      setRecordingDuration(0);

      timerRef.current = setInterval(() => {
        setRecordingDuration(Math.floor((Date.now() - startTimeRef.current) / 1000));
      }, 500);
    } catch (err: unknown) {
      console.error("Microphone access failed:", err);
      setRecorderError(
        t("audioFeedback.micDenied") || "Microphone access was denied. Please allow microphone permissions."
      );
    }
  }, [discardRecording, t]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsRecording(false);
  }, []);

  const openFeedback = (submission: AudioSubmission) => {
    discardRecording();
    setFeedbackFor(submission);
    setGrade(submission.feedback?.grade != null ? String(submission.feedback.grade) : "");
    setNotes(submission.feedback?.notes || "");
    setAudioFile(null);
    setAudioInputMode("record");
  };

  const closeFeedbackModal = () => {
    discardRecording();
    setFeedbackFor(null);
  };

  const handleSubmit = async () => {
    if (!feedbackFor) return;
    if (isRecording) {
      stopRecording();
    }

    setSaving(true);
    const ok = await submitFeedback({
      submission: feedbackFor.id,
      grade: grade ? Number(grade) : undefined,
      notes: notes || undefined,
      feedbackAudioFile: audioFile || undefined,
      feedbackId: feedbackFor.feedback?.id,
    });
    setSaving(false);

    if (ok) {
      discardRecording();
      setFeedbackFor(null);
      fetchSubmissions();
    }
  };

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="content p-4 sm:p-6 space-y-6 animate-fadeIn">
      {/* HEADER */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-bricolage text-[#292907] tracking-tight">
            {t("audioFeedback.title")}
          </h1>
          <p className="text-xs text-[#77796E] mt-1.5">
            {t("audioFeedback.subtitle")}
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold font-bricolage text-[#292907]">{assignments.length}</div>
          <div className="text-[10px] font-bold tracking-wider text-[#77796E] uppercase">{t("audioFeedback.assignmentsLabel")}</div>
        </div>
      </section>

      {error && (
        <div className="flex items-center gap-2 bg-[#F8E3E3] border border-[#F0C8C0] text-[#A33A2C] rounded-xl px-4 py-3 text-xs font-bold">
          <AlertTriangle className="w-4 h-4" />
          {error}
        </div>
      )}

      {/* FILTER TABS */}
      {(() => {
        const tabLabels: Record<string, string> = { all: t("audioFeedback.tabAll"), pending: t("audioFeedback.tabPending"), graded: t("audioFeedback.tabGraded") };
        return (
          <div className="border-b border-[#E8E6DC] flex gap-6 text-xs font-semibold">
            {(["all", "pending", "graded"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                className={`pb-3 transition-colors cursor-pointer capitalize ${activeTab === tab
                  ? "border-b-2 border-[#30402C] text-[#292907] font-bold"
                  : "text-[#77796E] hover:text-[#292907]"
                  }`}
                onClick={() => setActiveTab(tab)}
              >
                {tabLabels[tab]}
              </button>
            ))}
          </div>
        );
      })()}

      {/* SUBMISSIONS TABLE */}
      {isLoading ? (
        <TeacherAudioSubmissionsSkeleton count={4} />
      ) : (
        <div className="bg-white border border-[#E8E6DC] rounded-xl overflow-hidden">
          <div className="px-4 sm:px-5 py-4 border-b border-[#F2F1EA] flex items-center gap-2">
            <Mic className="w-4 h-4 text-[#30402C]" />
            <h2 className="text-sm font-bold font-bricolage text-[#292907]">{t("audioFeedback.studentSubmissions")}</h2>
          </div>
        {!isLoading && filtered.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#77796E]">
            {t("audioFeedback.emptyState")}
          </div>
        ) : (
          <div className="divide-y divide-[#F2F1EA]">
            {filtered.map((sub) => (
              <div key={sub.id} className="px-4 sm:px-5 py-3.5 flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-[#FAF9F3] border border-[#E8E6DC] flex items-center justify-center shrink-0">
                  <FileAudio className="w-4 h-4 text-[#30402C]" />
                </div>
                <div className="flex-1 min-w-0">
                  <b className="text-xs text-[#292907] block truncate">{sub.assignmentTitle || t("audioFeedback.fallbackAssignment")}</b>
                  <span className="text-[10px] text-[#A1A397] block">
                    {sub.createdAt ? new Date(sub.createdAt).toLocaleString() : t("audioFeedback.fallbackSubmitted")} ·{" "}
                    {sub.attempts ?? 0} {sub.attempts === 1 ? t("audioFeedback.attempt") : t("audioFeedback.attempts")}
                  </span>
                  {sub.feedback && (
                    <span className="text-[10px] text-[#477337] font-bold block">
                      {t("audioFeedback.gradeScore").replace("{s}", sub.feedback.grade != null ? String(sub.feedback.grade) : "—")}
                    </span>
                  )}
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusStyles[sub.status || "pending"] || statusStyles.pending
                    }`}
                >
                  {(sub.status || "pending").replace(/_/g, " ")}
                </span>
                {sub.audioFile && (
                  <a
                    href={sub.audioFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-[#30402C] hover:bg-gray-50 rounded-md transition-colors"
                    title={t("audioFeedback.listenTooltip")}
                  >
                    <Play className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  className="px-3 py-1.5 bg-[#30402C] text-white font-bold text-xs rounded-md hover:bg-[#42563A] transition-colors cursor-pointer"
                  onClick={() => openFeedback(sub)}
                >
                  {sub.feedback ? t("audioFeedback.updateFeedback") : t("audioFeedback.giveFeedback")}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      )}

      {/* FEEDBACK MODAL WITH LIVE VOICE RECORDER */}
      {feedbackFor && (
        <ModalPortal onClose={closeFeedbackModal}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[10px] font-bold tracking-wider text-[#66705B] uppercase block">
                  {t("audioFeedback.modalEyebrow")}
                </span>
                <h2 className="text-lg font-bold font-bricolage text-[#292907]">
                  {feedbackFor.assignmentTitle || t("audioFeedback.fallbackAssignment")}
                </h2>
              </div>
              <button
                type="button"
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
                onClick={closeFeedbackModal}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* STUDENT AUDIO STREAM */}
            {feedbackFor.audioFile && (
              <div className="bg-[#FAF9F3] border border-[#E8E6DC] rounded-xl p-3 mb-4 space-y-1.5">
                <span className="text-[11px] font-bold text-[#38452E] flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 text-[#556B3A]" />
                  {t("audioFeedback.listenToRecording")}
                </span>
                <audio controls src={feedbackFor.audioFile} className="w-full h-8" />
              </div>
            )}

            <div className="space-y-4">
              {/* GRADE INPUT */}
              <div>
                <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("audioFeedback.gradeLabel")}</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  placeholder={t("audioFeedback.gradePlaceholder")}
                  className="w-full px-3 py-2 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744]"
                />
              </div>

              {/* NOTES TEXTAREA */}
              <div>
                <label className="block text-xs font-bold text-[#38452E] mb-1.5">{t("audioFeedback.notesLabel")}</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t("audioFeedback.notesPlaceholder")}
                  className="w-full px-3 py-2 border border-[#E8E6DC] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#5F8744] resize-none"
                />
              </div>

              {/* VOICE FEEDBACK SECTION (Live Record vs File Upload) */}
              <div className="space-y-2 border-t border-[#E8E6DC] pt-3.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-[#38452E]">
                    {t("audioFeedback.recordedFeedbackLabel")}
                  </label>
                  {/* Mode switcher tabs */}
                  <div className="flex items-center bg-[#F0F2E8] p-0.5 rounded-lg text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        discardRecording();
                        setAudioInputMode("record");
                      }}
                      className={`px-2.5 py-1 rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                        audioInputMode === "record"
                          ? "bg-white text-[#292907] shadow-xs"
                          : "text-[#77796E] hover:text-[#292907]"
                      }`}
                    >
                      <Mic className="w-3 h-3" />
                      {t("audioFeedback.recordTab")}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        discardRecording();
                        setAudioInputMode("upload");
                      }}
                      className={`px-2.5 py-1 rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                        audioInputMode === "upload"
                          ? "bg-white text-[#292907] shadow-xs"
                          : "text-[#77796E] hover:text-[#292907]"
                      }`}
                    >
                      <Upload className="w-3 h-3" />
                      {t("audioFeedback.uploadTab")}
                    </button>
                  </div>
                </div>

                {/* Existing on-file feedback if re-grading */}
                {feedbackFor.feedback?.feedbackAudioFile && !audioFile && !isRecording && (
                  <div className="bg-[#F6F8F0] border border-[#E0E6CE] rounded-lg p-2.5 text-xs text-[#40572D]">
                    <span className="font-bold block mb-1">{t("audioFeedback.existingAudio")}:</span>
                    <audio controls src={feedbackFor.feedback.feedbackAudioFile} className="w-full h-8" />
                  </div>
                )}

                {/* MODE 1: LIVE MICROPHONE RECORDER */}
                {audioInputMode === "record" ? (
                  <div className="bg-[#FAF9F3] border border-[#E8E6DC] rounded-xl p-3.5 space-y-3">
                    {recorderError && (
                      <div className="text-xs text-[#A33A2C] bg-[#F8E3E3] border border-[#F0C8C0] p-2 rounded-lg font-medium">
                        {recorderError}
                      </div>
                    )}

                    {isRecording ? (
                      /* ACTIVE RECORDING STATE */
                      <div className="flex items-center justify-between bg-white border border-red-200 rounded-lg p-3 shadow-xs">
                        <div className="flex items-center gap-2.5">
                          <span className="w-3 h-3 rounded-full bg-red-600 animate-ping" />
                          <div className="flex flex-col">
                            <span className="text-xs font-bold text-red-700">
                              {t("audioFeedback.recordingNow")}
                            </span>
                            <span className="text-sm font-mono font-bold text-red-900">
                              {formatDuration(recordingDuration)}
                            </span>
                          </div>
                        </div>

                        {/* Animated waveform bars */}
                        <div className="flex items-center gap-1 h-6 px-3">
                          <span className="w-1 bg-red-500 rounded-full animate-pulse h-3" />
                          <span className="w-1 bg-red-500 rounded-full animate-pulse h-5 delay-75" />
                          <span className="w-1 bg-red-500 rounded-full animate-pulse h-6 delay-150" />
                          <span className="w-1 bg-red-500 rounded-full animate-pulse h-4 delay-100" />
                          <span className="w-1 bg-red-500 rounded-full animate-pulse h-2 delay-200" />
                        </div>

                        <button
                          type="button"
                          onClick={stopRecording}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Square className="w-3.5 h-3.5 fill-current" />
                          {t("audioFeedback.stopRecording")}
                        </button>
                      </div>
                    ) : audioPreviewUrl ? (
                      /* RECORDED PREVIEW STATE */
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-bold text-[#38452E]">
                          <span className="flex items-center gap-1.5 text-[#30402C]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#477337]" />
                            {t("audioFeedback.recordedPreview")} ({formatDuration(recordingDuration)})
                          </span>
                          <button
                            type="button"
                            onClick={discardRecording}
                            className="flex items-center gap-1 text-[11px] text-[#A33A2C] hover:text-red-700 font-bold cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            {t("audioFeedback.reRecord")}
                          </button>
                        </div>
                        <audio controls src={audioPreviewUrl} className="w-full h-8 rounded" />
                      </div>
                    ) : (
                      /* READY TO RECORD BUTTON */
                      <button
                        type="button"
                        onClick={startRecording}
                        className="w-full py-3.5 px-4 border-2 border-dashed border-[#556B3A]/40 hover:border-[#556B3A] bg-white hover:bg-[#F2F5EB] rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-[#30402C] transition-all cursor-pointer shadow-2xs"
                      >
                        <span className="w-7 h-7 rounded-full bg-[#EAF0DF] flex items-center justify-center text-[#40572D]">
                          <Mic className="w-4 h-4" />
                        </span>
                        <span>{t("audioFeedback.startRecording")}</span>
                      </button>
                    )}
                  </div>
                ) : (
                  /* MODE 2: FILE UPLOAD PICKER */
                  <div className="bg-[#FAF9F3] border border-[#E8E6DC] rounded-xl p-3.5 space-y-2">
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                      className="w-full text-xs text-[#77796E] file:mr-3 file:px-3 file:py-2 file:rounded-md file:border-0 file:bg-[#E6EAD7] file:text-[#35462C] file:text-xs file:font-bold cursor-pointer"
                    />
                    {audioFile && (
                      <span className="text-[11px] text-[#477337] font-semibold block">
                        Selected: {audioFile.name} ({(audioFile.size / 1024 / 1024).toFixed(2)} MB)
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex justify-end gap-2 pt-3 border-t border-[#E8E6DC]">
                <button
                  type="button"
                  className="px-4 py-2 border border-[#D8D8CC] rounded-lg text-xs font-bold text-[#38452E] hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={closeFeedbackModal}
                >
                  {t("audioFeedback.cancel")}
                </button>
                <button
                  type="button"
                  className="px-4 py-2 bg-[#30402C] text-white rounded-lg text-xs font-bold hover:bg-[#42563A] transition-colors disabled:opacity-50 cursor-pointer flex items-center"
                  disabled={saving || isRecording}
                  onClick={handleSubmit}
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 inline animate-spin mr-1.5" />}
                  {t("audioFeedback.submitFeedback")}
                </button>
              </div>
            </div>
          </div>
        </ModalPortal>
      )}
    </div>
  );
}

