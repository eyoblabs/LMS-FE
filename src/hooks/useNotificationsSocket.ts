"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { ENV } from "@/lib/env";

export interface RealtimeNotification {
  id: string;
  type: string;
  title: string;
  body: string;
  channel?: string;
  isRead?: boolean;
  createdAt?: string | null;
}

type WsMessage =
  | { type: "notification"; notification: RealtimeNotification }
  | { type: "unread_count"; count: number }
  | { type: "pong" }
  | Record<string, unknown>;

async function fetchWsToken(): Promise<string | null> {
  try {
    const res = await fetch("/api/auth/ws-token", { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    return data.token || null;
  } catch {
    return null;
  }
}

interface UseNotificationsSocketOptions {
  enabled?: boolean;
  onNotification?: (notification: RealtimeNotification) => void;
  onUnreadCount?: (count: number) => void;
}

const MAX_BACKOFF_MS = 60_000;

/**
 * Persistent per-user notification stream
 * (`/api/v1/fastapi/notifications/ws`). Reconnects with exponential
 * backoff and refreshes the JWT on every retry.
 */
export function useNotificationsSocket({
  enabled = true,
  onNotification,
  onUnreadCount,
}: UseNotificationsSocketOptions) {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pingTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reconnectAttempts = useRef(0);
  const handlersRef = useRef({ onNotification, onUnreadCount });
  const connectRef = useRef<() => void>(() => {});
  const [connected, setConnected] = useState(false);

  // Keep latest handlers reachable from long-lived WS callbacks.
  useEffect(() => {
    handlersRef.current = { onNotification, onUnreadCount };
  });

  const stopPing = useCallback(() => {
    if (pingTimer.current) {
      clearInterval(pingTimer.current);
      pingTimer.current = null;
    }
  }, []);

  const clearReconnectTimer = useCallback(() => {
    if (reconnectTimer.current) {
      clearTimeout(reconnectTimer.current);
      reconnectTimer.current = null;
    }
  }, []);

  const connect = useCallback(() => {
    const current = wsRef.current;
    if (current && (current.readyState === WebSocket.OPEN || current.readyState === WebSocket.CONNECTING)) {
      return;
    }

    void (async () => {
      const token = await fetchWsToken();
      if (!token) return;

      const wsBase = ENV.backendUrl.replace(/^http/, "ws");
      const ws = new WebSocket(`${wsBase}/api/v1/fastapi/notifications/ws?token=${token}`);
      wsRef.current = ws;

      ws.onopen = () => {
        setConnected(true);
        reconnectAttempts.current = 0;
        // Keepalive so proxies don't idle-kill the connection.
        stopPing();
        pingTimer.current = setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type: "ping" }));
        }, 30_000);
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data) as WsMessage;
          if ((data as { type?: string }).type === "notification") {
            handlersRef.current.onNotification?.(
              (data as { notification: RealtimeNotification }).notification
            );
          } else if ((data as { type?: string }).type === "unread_count") {
            handlersRef.current.onUnreadCount?.((data as { count: number }).count);
          }
        } catch {
          // ignore malformed frames
        }
      };

      ws.onclose = () => {
        setConnected(false);
        stopPing();
        const attempt = reconnectAttempts.current;
        const delay = Math.min(1000 * 2 ** attempt, MAX_BACKOFF_MS);
        reconnectAttempts.current = attempt + 1;
        reconnectTimer.current = setTimeout(() => connectRef.current(), delay);
      };

      ws.onerror = () => ws.close();
    })();
  }, [stopPing]);

  // Expose `connect` to the reconnect timer without a lexical self-reference.
  useEffect(() => {
    connectRef.current = connect;
  }, [connect]);

  useEffect(() => {
    if (!enabled) {
      // Closing fires ws.onclose, which settles the connected flag.
      clearReconnectTimer();
      wsRef.current?.close();
      wsRef.current = null;
      return;
    }

    connectRef.current();

    return () => {
      clearReconnectTimer();
      stopPing();
      wsRef.current?.close();
      wsRef.current = null;
      reconnectAttempts.current = 0;
    };
  }, [enabled, clearReconnectTimer, stopPing]);

  return { connected };
}
