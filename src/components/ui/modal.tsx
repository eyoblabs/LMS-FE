"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

interface ModalPortalProps {
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

const emptySubscribe = () => () => {};

export function ModalPortal({ children, onClose, className = "" }: ModalPortalProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  if (!isClient) return null;

  return createPortal(
    <div
      className={`overlay-scope fixed inset-0 bg-black/35 backdrop-blur-[3px] flex items-center justify-center p-4 z-[99999] animate-fadeIn ${className}`}
      onClick={onClose}
    >
      <div onClick={(e) => e.stopPropagation()} className="w-full flex justify-center">
        {children}
      </div>
    </div>,
    document.body
  );
}
