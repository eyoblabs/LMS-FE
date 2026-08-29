"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { ENV } from "@/lib/env";

import { useAuthStore } from "@/stores/authStore";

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

  const handlersRef = useRef({
    onMessage,
    onTyping,
    onPresence,
    onRead,
    onConnect,
    onDisconnect,
  });
  const connectRef = useRef<() => void>(() => {});

  useEffect(() => {
    handlersRef.current = {
      onMessage,
      onTyping,
      onPresence,
      onRead,
      onConnect,
      onDisconnect,
    };
  });

  const clearReconnect = useCallback(() => {
    if (reconnectTimer.current) {
      clearTimeout(reconnectTimer.current);
      reconnectTimer.current = null;
    }
  }, []);

  const doConnect = useCallback((token: string) => {
    if (!conversationId) return;
    if (wsRef.current?.readyState === WebSocket.OPEN || wsRef.current?.readyState === WebSocket.CONNECTING) return;

    const wsBase = ENV.backendUrl.replace(/^http/, "ws");
    const url = `${wsBase}/api/v1/fastapi/messaging/ws/${conversationId}?token=${token}`;

    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen = () => {
      setConnected(true);
      reconnectAttempts.current = 0;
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
        // ignore
      }
    };

    ws.onclose = () => {
      setConnected(false);
      handlersRef.current.onDisconnect?.();

      if (tokenRef.current) {
        const attempt = reconnectAttempts.current;
        const delay = Math.min(1000 * 2 ** attempt, 30000);
        reconnectAttempts.current = attempt + 1;
        reconnectTimer.current = setTimeout(() => {
          connectRef.current();
        }, delay);
      }
    };

    ws.onerror = () => {
      ws.close();
    };
  }, [conversationId]);

  const connect = useCallback(async () => {
    if (!conversationId) return;

    if (!tokenRef.current) {
      const token = await useAuthStore.getState().getWsToken();
      if (!token) return;
      tokenRef.current = token;
    }

    doConnect(tokenRef.current);
  }, [conversationId, doConnect]);

  useEffect(() => {
    connectRef.current = connect;
  }, [connect]);

  // Connect / disconnect when conversationId changes
  useEffect(() => {
    clearReconnect();
    reconnectAttempts.current = 0;

    if (!conversationId) {
      wsRef.current?.close();
      wsRef.current = null;
      tokenRef.current = null;
      return;
    }

    connectRef.current();

    return () => {
      clearReconnect();
      wsRef.current?.close();
      wsRef.current = null;
      tokenRef.current = null;
      reconnectAttempts.current = 0;
    };
  }, [conversationId, clearReconnect]);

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
