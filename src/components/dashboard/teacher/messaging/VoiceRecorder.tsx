"use client";

import React, { useState, useRef, useCallback } from "react";
import { Mic, Square, Loader2 } from "lucide-react";
import { useI18n } from "@/i18n";

interface VoiceRecorderProps {
  onRecordingComplete: (blob: Blob, duration: number) => void;
}

export const VoiceRecorder = ({ onRecordingComplete }: VoiceRecorderProps) => {
  const { t } = useI18n();
  const [recording, setRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [uploading, setUploading] = useState(false);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTime = useRef<number>(0);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream, { mimeType: "audio/webm;codecs=opus" });
      chunks.current = [];

      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.current.push(e.data);
      };

      mr.onstop = () => {
        const blob = new Blob(chunks.current, { type: "audio/webm" });
        const dur = (Date.now() - startTime.current) / 1000;
        stream.getTracks().forEach((t) => t.stop());
        onRecordingComplete(blob, dur);
      };

      mediaRecorder.current = mr;
      mr.start();
      startTime.current = Date.now();
      setRecording(true);
      setDuration(0);

      timerRef.current = setInterval(() => {
        setDuration((Date.now() - startTime.current) / 1000);
      }, 100);
    } catch {
      // Microphone access denied
    }
  }, [onRecordingComplete]);

  const stopRecording = useCallback(() => {
    if (mediaRecorder.current?.state === "recording") {
      mediaRecorder.current.stop();
    }
    if (timerRef.current) clearInterval(timerRef.current);
    setRecording(false);
  }, []);

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex items-center gap-2">
      {recording ? (
        <>
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs text-[#77796E] font-mono">{formatDuration(duration)}</span>
          <button
            type="button"
            onClick={stopRecording}
            className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors cursor-pointer"
          >
            <Square className="w-3.5 h-3.5" />
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={startRecording}
          disabled={uploading}
          className="p-2 text-[#77796E] hover:text-[#30402C] hover:bg-[#F0F3E8] rounded-full transition-colors cursor-pointer disabled:opacity-50"
          title={t("messaging.recordVoice")}
        >
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mic className="w-4 h-4" />}
        </button>
      )}
    </div>
  );
};
