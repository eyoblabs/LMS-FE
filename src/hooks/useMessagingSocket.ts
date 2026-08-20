"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { ENV } from "@/lib/env";

type WsMessage = {
  type: string;
  [key: string]: unknown;
};

interface UseMessagingSocketOptions {
  conversationId: string | null;
  onMessage?: (msg: WsMessage) => void;
  onTyping?: (userId: string, isTyping: boolean) => void;
  onPresence?: (userId: string, online: boolean) => void;
  onRead?: (userId: string) => void;
  onConnect?: () => void;
  onDisconnect?: () => void;
}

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
  const reconnectAttempts = useRef(0);
  const tokenRef = useRef<string | null>(null);
  const [connected, setConnected] = useState(false);

  const onMessageRef = useRef(onMessage);
  const onTypingRef = useRef(onTyping);
  const onPresenceRef = useRef(onPresence);
  const onReadRef = useRef(onRead);
  const onConnectRef = useRef(onConnect);
  const onDisconnectRef = useRef(onDisconnect);

  onMessageRef.current = onMessage;
  onTypingRef.current = onTyping;
  onPresenceRef.current = onPresence;
  onReadRef.current = onRead;
  onConnectRef.current = onConnect;
  onDisconnectRef.current = onDisconnect;

  const clearReconnect = useCallback(() => {
    if (reconnectTimer.current) {
      clearTimeout(reconnectTimer.current);
      reconnectTimer.current = null;
    }
  }, []);

  const doConnect = useCallback((token: string) => {
    if (!conversationId) return;
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    const wsBase = ENV.backendUrl.replace(/^http/, "ws");
    const url = `${wsBase}/api/v1/fastapi/messaging/ws/${conversationId}?token=${token}`;

    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen = () => {
      setConnected(true);
      reconnectAttempts.current = 0;
      onConnectRef.current?.();
    };

    ws.onmessage = (event) => {
      try {
        const data: WsMessage = JSON.parse(event.data);
        switch (data.type) {
          case "message":
            onMessageRef.current?.(data);
            break;
          case "typing":
            onTypingRef.current?.(data.user_id as string, data.isTyping as boolean);
            break;
          case "presence":
            onPresenceRef.current?.(data.user_id as string, data.online as boolean);
            break;
          case "read":
            onReadRef.current?.(data.user_id as string);
            break;
        }
      } catch {
        // ignore
      }
    };

    ws.onclose = () => {
      setConnected(false);
      onDisconnectRef.current?.();

      if (tokenRef.current) {
        const attempt = reconnectAttempts.current;
        const delay = Math.min(1000 * 2 ** attempt, 30000);
        reconnectAttempts.current = attempt + 1;
        reconnectTimer.current = setTimeout(() => {
          if (tokenRef.current) doConnect(tokenRef.current);
        }, delay);
      }
    };

    ws.onerror = () => {
      ws.close();
    };
  }, [conversationId]);

  const connect = useCallback(async () => {
    if (!conversationId) return;

    // Fetch token from server (cookie is httpOnly, not readable from JS)
    if (!tokenRef.current) {
      const token = await fetchWsToken();
      if (!token) return;
      tokenRef.current = token;
    }

    doConnect(tokenRef.current);
  }, [conversationId, doConnect]);

  // Connect / disconnect when conversationId changes
  useEffect(() => {
    clearReconnect();
    reconnectAttempts.current = 0;
    tokenRef.current = null;

    if (conversationId) {
      connect();
    } else {
      wsRef.current?.close();
      wsRef.current = null;
      tokenRef.current = null;
      setConnected(false);
    }

    return () => {
      clearReconnect();
      wsRef.current?.close();
      wsRef.current = null;
      tokenRef.current = null;
      setConnected(false);
    };
  }, [conversationId, connect, clearReconnect]);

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

  return { connected, sendMessage, sendTyping, markRead };
}
