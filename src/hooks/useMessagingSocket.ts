"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { ENV } from "@/lib/env";

import { useAuthStore } from "@/stores/authStore";

type WsMessage = {
  type: string;
  [key: string]: unknown;
};

export type MessagingSocketStatus = "idle" | "connecting" | "connected" | "reconnecting";

interface UseMessagingSocketOptions {
  conversationId: string | null;
  onMessage?: (msg: WsMessage) => void;
  onTyping?: (userId: string, isTyping: boolean) => void;
  onPresence?: (userId: string, online: boolean) => void;
  onRead?: (userId: string) => void;
  onConnect?: () => void;
  onDisconnect?: () => void;
}

const MAX_BACKOFF_MS = 30_000;
const KEEPALIVE_MS = 30_000;

/**
 * Per-conversation real-time messaging socket
 * (`/api/v1/fastapi/messaging/ws/{conversationId}`).
 *
 * - Status machine: idle (no conversation) / connecting / connected / reconnecting
 * - Refreshes the JWT on every attempt so expired tokens self-heal
 * - Keepalive ping (proxies idle-kill otherwise)
 * - Exponential backoff reconnect that never fires for stale sockets
 */
export function useMessagingSocket({
  conversationId,
  onMessage,
  onTyping,
  onPresence,
  onRead,
  onConnect,
  onDisconnect,
}: UseMessagingSocketOptions) {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pingTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reconnectAttempts = useRef(0);
  const connectingRef = useRef(false);
  const convIdRef = useRef(conversationId);
  const [status, setStatus] = useState<MessagingSocketStatus>(
    conversationId ? "connecting" : "idle"
  );

  const handlersRef = useRef({
    onMessage,
    onTyping,
    onPresence,
    onRead,
    onConnect,
    onDisconnect,
  });
  const connectRef = useRef<() => void>(() => {});

  // Keep latest handlers + conversation id reachable from long-lived callbacks.
  useEffect(() => {
    handlersRef.current = {
      onMessage,
      onTyping,
      onPresence,
      onRead,
      onConnect,
      onDisconnect,
    };
    convIdRef.current = conversationId;
  });

  const clearReconnect = useCallback(() => {
    if (reconnectTimer.current) {
      clearTimeout(reconnectTimer.current);
      reconnectTimer.current = null;
    }
  }, []);

  const stopPing = useCallback(() => {
    if (pingTimer.current) {
      clearInterval(pingTimer.current);
      pingTimer.current = null;
    }
  }, []);

  const connect = useCallback(() => {
    const current = wsRef.current;
    if (current && (current.readyState === WebSocket.OPEN || current.readyState === WebSocket.CONNECTING)) {
      return;
    }
    if (connectingRef.current) return;

    const convId = convIdRef.current;
    if (!convId) return;

    connectingRef.current = true;
    setStatus("connecting");

    void (async () => {
      const token = await useAuthStore.getState().getWsToken();
      if (!token) {
        connectingRef.current = false;
        setStatus((s) => (s === "idle" ? s : "reconnecting"));
        return;
      }
      if (convIdRef.current !== convId) {
        connectingRef.current = false;
        return;
      }

      // Replace any previous socket (handles StrictMode double invokes).
      const prev = wsRef.current;
      wsRef.current = null;
      if (prev) prev.close();

      const wsBase = ENV.backendUrl.replace(/^http/, "ws");
      const ws = new WebSocket(
        `${wsBase}/api/v1/fastapi/messaging/ws/${convId}?token=${encodeURIComponent(token)}`
      );
      wsRef.current = ws;

      ws.onopen = () => {
        connectingRef.current = false;
        if (convIdRef.current !== convId) {
          ws.close();
          return;
        }
        reconnectAttempts.current = 0;
        stopPing();
        setStatus("connected");
        pingTimer.current = setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: "ping" }));
          }
        }, KEEPALIVE_MS);
        handlersRef.current.onConnect?.();
      };

      ws.onmessage = (event) => {
        try {
          const data: WsMessage = JSON.parse(event.data);
          switch (data.type) {
            case "message":
              handlersRef.current.onMessage?.(data);
              break;
            case "typing":
              handlersRef.current.onTyping?.(data.user_id as string, data.isTyping as boolean);
              break;
            case "presence":
              handlersRef.current.onPresence?.(data.user_id as string, data.online as boolean);
              break;
            case "read":
              handlersRef.current.onRead?.(data.user_id as string);
              break;
          }
        } catch {
          // ignore malformed frames
        }
      };

      ws.onclose = () => {
        connectingRef.current = false;
        stopPing();
        if (wsRef.current !== ws) return;
        setStatus((s) => (s === "idle" ? s : "reconnecting"));
        handlersRef.current.onDisconnect?.();

        if (convIdRef.current === convId) {
          const attempt = reconnectAttempts.current;
          const delay = Math.min(1000 * 2 ** attempt, MAX_BACKOFF_MS);
          reconnectAttempts.current = attempt + 1;
          reconnectTimer.current = setTimeout(() => {
            if (convIdRef.current === convId) connectRef.current();
          }, delay);
        }
      };

      ws.onerror = () => {
        if (wsRef.current === ws) ws.close();
      };
    })();
  }, [stopPing]);

  useEffect(() => {
    connectRef.current = connect;
  }, [connect]);

  // Connect / disconnect when conversationId changes.
  useEffect(() => {
    clearReconnect();
    reconnectAttempts.current = 0;
    connectingRef.current = false;
    const prev = wsRef.current;
    wsRef.current = null;
    if (prev) prev.close();

    if (!conversationId) {
      convIdRef.current = null;
      return;
    }

    connectRef.current();

    return () => {
      clearReconnect();
      stopPing();
      reconnectAttempts.current = 0;
      const current = wsRef.current;
      wsRef.current = null;
      if (current) current.close();
    };
  }, [conversationId, clearReconnect, stopPing]);

  const sendMessage = useCallback((payload: Record<string, unknown>) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(payload));
    }
  }, []);

  const sendTyping = useCallback((isTyping: boolean) => {
    sendMessage({ type: "typing", is_typing: isTyping });
  }, [sendMessage]);

  const markRead = useCallback(() => {
    sendMessage({ type: "read" });
  }, [sendMessage]);

  const effectiveStatus: MessagingSocketStatus = conversationId ? status : "idle";
  const connected = effectiveStatus === "connected";

  return { connected, status: effectiveStatus, sendMessage, sendTyping, markRead };
}