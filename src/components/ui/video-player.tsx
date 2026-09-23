"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Hls from "hls.js";
import { useVideoProtection, blockContentActions } from "@/hooks/useVideoProtection";
import { VideoWatermark } from "@/components/ui/video-watermark";

interface VideoPlayerProps {
  src: string;
  fallbackSrc?: string;
  poster?: string;
  className?: string;
  protect?: boolean;
  watermark?: string;
}

export function VideoPlayer({ src, fallbackSrc, poster, className = "", protect = false, watermark = "" }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [useFallback, setUseFallback] = useState(false);
  const [prevSrc, setPrevSrc] = useState(src);

  useVideoProtection(protect);

  if (prevSrc !== src) {
    setPrevSrc(src);
    setUseFallback(false);
  }

  const activeSrc = useFallback && fallbackSrc ? fallbackSrc : src;
  const isHls = activeSrc.includes(".m3u8") || activeSrc.includes("/hls/");

  const destroy = useCallback(() => {
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
  }, []);

  const handleFallback = useCallback(() => {
    if (fallbackSrc && !useFallback) {
      destroy();
      setError(null);
      setLoading(true);
      setUseFallback(true);
      return true;
    }
    return false;
  }, [fallbackSrc, useFallback, destroy]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeSrc) return;

    destroy();
    setError(null);
    setLoading(true);

    if (isHls && Hls.isSupported()) {
      const queryParams = activeSrc.includes("?") ? activeSrc.substring(activeSrc.indexOf("?")) : "";

      class SignedUrlLoader extends Hls.DefaultConfig.loader {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        load(context: any, config: any, callbacks: any) {
          if (queryParams && context?.url && !context.url.includes("?")) {
            context.url = `${context.url}${queryParams}`;
          }
          super.load(context, config, callbacks);
        }
      }

      const hls = new Hls({
        startFragPrefetch: true,
        maxBufferLength: 30,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        loader: SignedUrlLoader as any,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        pLoader: SignedUrlLoader as any,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        fLoader: SignedUrlLoader as any,
      });
      hlsRef.current = hls;


      hls.loadSource(activeSrc);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        console.log('[VideoPlayer] HLS manifest parsed successfully');
        setLoading(false);
        video.play().catch(() => { });
      });

      hls.on(Hls.Events.ERROR, (_event, data) => {

        if (data.fatal) {
          const switched = handleFallback();
          if (!switched) {
            setError(`Failed to load video stream (${data.details || 'network error'})`);
            setLoading(false);
          }
        }
      });
    } else if (isHls && video.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari native HLS

      video.src = activeSrc;
      video.addEventListener("loadedmetadata", () => {
        setLoading(false);
        video.play().catch(() => { });
      });
      video.addEventListener("error", (e) => {

        if (!handleFallback()) {
          setError("Failed to load video stream");
          setLoading(false);
        }
      });
    } else {
      // Direct MP4 / other

      video.src = activeSrc;
      video.addEventListener("loadeddata", () => setLoading(false));
      video.addEventListener("error", (e) => {

        if (!handleFallback()) {
          setError("Failed to load video");
          setLoading(false);
        }
      });
    }

    return destroy;
  }, [activeSrc, isHls, destroy, handleFallback]);

  return (
    <div
      className={`relative bg-black rounded-lg overflow-hidden ${protect ? "select-none" : ""} ${className}`}
      {...(protect ? blockContentActions : {})}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#292907]/80 z-10">
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-2 border-[#D9A441] border-t-transparent rounded-full animate-spin" />
            <span className="text-xs text-[#D9A441] font-bold">Loading video...</span>
          </div>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#292907]/80 z-10">
          <span className="text-xs text-red-400">{error}</span>
        </div>
      )}
      {watermark && <VideoWatermark text={watermark} />}
      <video
        ref={videoRef}
        poster={poster}
        controls
        playsInline
        crossOrigin="anonymous"
        disablePictureInPicture={protect}
        controlsList={protect ? "nodownload noplaybackrate" : undefined}
        className="w-full aspect-video"
      />
    </div>
  );
}
