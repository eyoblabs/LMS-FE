"use client";

import React from "react";
import "@livekit/components-styles";
import {
  LiveKitRoom,
  VideoConference,
} from "@livekit/components-react";
import { ModalPortal } from "@/components/ui/modal";
import { X, AlertCircle, Sparkles } from "lucide-react";
import { TeacherJoinToken } from "@/types/teacher";
import { LiveCoPilotSidebar } from "./LiveCoPilotSidebar";
import { useAiApproved } from "@/hooks/useAiApproved";

interface LiveKitProductionRoomProps {
  joinInfo: TeacherJoinToken;
  sessionTitle?: string;
  onClose: () => void;
}

const knownHarmlessLayoutError = (message?: string): boolean => {
  if (!message) return false;
  return (
    message.includes("Element not part of the array") ||
    message.includes("updatePages")
  );
};

class ConferenceErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    if (knownHarmlessLayoutError(message)) {
      this.setState({ hasError: false });
      return;
    }
    console.warn("LiveKit conference layout notice (recovered):", error);
    setTimeout(() => {
      this.setState({ hasError: false });
    }, 100);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-[#090C08] text-xs text-[#8E9B82]">
          <span>Syncing video streams...</span>
        </div>
      );
    }
    return this.props.children;
  }
}

export const LiveKitProductionRoom = ({
  joinInfo,
  sessionTitle = "Live Class Session",
  onClose,
}: LiveKitProductionRoomProps) => {
  const rawUrl =
    process.env.NEXT_PUBLIC_LIVEKIT_URL ||
    joinInfo.url ||
    "wss://lms-backend-w0jl6ep1.livekit.cloud";

  // LiveKit signal connection requires ws:// or wss://
  const serverUrl = rawUrl
    .replace(/^http:\/\//i, "ws://")
    .replace(/^https:\/\//i, "wss://");

  const [connectionError, setConnectionError] = React.useState<string | null>(null);
  const [showCoPilot, setShowCoPilot] = React.useState(true);
  const isAiApproved = useAiApproved();

  return (
    <ModalPortal onClose={onClose}>
      <div
        className="fixed inset-0 z-50 bg-[#0B0F09] flex flex-col text-white overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
        data-lk-theme="default"
      >
        {/* TOP HEADER */}
        <header className="h-14 px-6 bg-[#141B12] border-b border-[#263321] flex items-center justify-between shrink-0 z-20">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-2.5 py-1 bg-red-500/20 text-red-400 border border-red-500/30 rounded-full text-[10px] font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              LIVE
            </div>
            <div className="h-4 w-px bg-[#263321]" />
            <h1 className="font-bricolage font-bold text-sm text-white truncate max-w-md">
              {sessionTitle}
            </h1>
            <span className="text-[11px] font-mono text-[#8E9B82] bg-[#1F2B1C] px-2 py-0.5 rounded border border-[#2E3D29]">
              Room: {joinInfo.room_name}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Live AI Co-Pilot Toggle or Request Button */}
            {isAiApproved ? (
              <button
                type="button"
                onClick={() => setShowCoPilot(!showCoPilot)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                  showCoPilot
                    ? "bg-[#D9A441] text-[#292907] border-[#E8B95E] shadow-sm"
                    : "bg-[#1F2B1C] text-[#8E9B82] border-[#2E3D29] hover:text-white"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                AI Co-Pilot HUD
              </button>
            ) : (
              <span className="px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-[#1F2B1C] text-[#D9A441] border border-[#2E3D29] flex items-center gap-1.5" title="Request AI Suite approval in Settings or AI Chat to unlock Live Co-Pilot">
                <Sparkles className="w-3 h-3" />
                AI Co-Pilot (Requires Admin Approval)
              </span>
            )}

            <span className="text-xs text-[#8E9B82] font-medium hidden sm:inline">
              Host: <span className="text-white font-semibold">{joinInfo.identity || "Teacher"}</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-[#8E9B82] hover:text-white hover:bg-[#1F2B1C] rounded-lg transition-colors cursor-pointer"
              title="Close Room"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* CONNECTION ERROR NOTICE */}
        {connectionError && (
          <div className="bg-amber-500/15 border-b border-amber-500/30 px-6 py-2.5 text-xs text-amber-200 flex items-center justify-between shrink-0 z-20">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                {connectionError.includes("device") || connectionError.includes("Permission")
                  ? `Media Notice: ${connectionError}. Please check your camera and microphone browser permissions.`
                  : `LiveKit Connection: ${connectionError}`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setConnectionError(null)}
              className="underline text-[11px] hover:text-white cursor-pointer ml-4"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* MAIN BODY: VIDEO CONFERENCE + AI COPILOT HUD */}
        <div className="flex-1 flex overflow-hidden bg-[#090C08]">
          <LiveKitRoom
            video={true}
            audio={true}
            token={joinInfo.token}
            serverUrl={serverUrl}
            connect={true}
            onError={(err) => {
              console.warn("LiveKit Room connection notice:", err);
              setConnectionError(
                err.message || "Failed to establish WebRTC connection to LiveKit Cloud"
              );
            }}
            className="w-full h-full flex"
          >
            <div className="flex-1 relative overflow-hidden">
              <ConferenceErrorBoundary>
                <VideoConference />
              </ConferenceErrorBoundary>
            </div>

            {/* AI Co-Pilot HUD Sidebar inside LiveKit Context */}
            {isAiApproved && (
              <LiveCoPilotSidebar
                sessionId={joinInfo.room_name || "live-session"}
                isOpen={showCoPilot}
                onClose={() => setShowCoPilot(false)}
                recentTranscript={sessionTitle}
              />
            )}
          </LiveKitRoom>
        </div>
      </div>
    </ModalPortal>
  );
};
