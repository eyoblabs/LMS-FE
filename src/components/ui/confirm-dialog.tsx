"use client";

import React, { useEffect, useRef } from "react";
import { TriangleAlert } from "lucide-react";
import { ModalPortal } from "@/components/ui/modal";
import { Spinner } from "@/components/ui/spinner";

interface ConfirmDialogProps {
    open: boolean;
    title: string;
    /** The item being affected, shown highlighted in the body. */
    highlightText?: string;
    message?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    /** While pending the dialog can't be dismissed and shows a spinner. */
    isPending?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

/**
 * Production confirmation dialog for destructive actions.
 * Replaces native window.confirm() with an accessible, styled
 * alert dialog that supports async confirmation.
 */
export function ConfirmDialog({
    open,
    title,
    highlightText,
    message,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    isPending = false,
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    const cancelRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;
        cancelRef.current?.focus();
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" && !isPending) {
                event.stopPropagation();
                onCancel();
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open, isPending, onCancel]);

    if (!open) return null;

    return (
        <ModalPortal onClose={isPending ? undefined : onCancel}>
            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirm-dialog-title"
                aria-describedby={highlightText ? "confirm-dialog-highlight" : "confirm-dialog-title"}
                className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl animate-scaleUp"
            >
                <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50">
                        <TriangleAlert className="h-5 w-5 text-red-600" />
                    </div>
                    <div className="min-w-0 flex-1">
                        <h2
                            id="confirm-dialog-title"
                            className="font-bricolage text-base font-semibold leading-snug text-[#292907]"
                        >
                            {title}
                        </h2>
                        {highlightText && (
                            <p
                                id="confirm-dialog-highlight"
                                className="mt-1.5 break-words rounded-lg bg-[#FAF8F2] px-2.5 py-1.5 font-manrope text-xs font-semibold text-[#292907]"
                            >
                                &ldquo;{highlightText}&rdquo;
                            </p>
                        )}
                        {message && (
                            <p className="mt-2 font-manrope text-xs leading-relaxed text-[#77796E]">
                                {message}
                            </p>
                        )}
                    </div>
                </div>

                <div className="mt-6 flex justify-end gap-2.5">
                    <button
                        ref={cancelRef}
                        type="button"
                        disabled={isPending}
                        onClick={onCancel}
                        className="rounded-xl border border-[#D1D5DB] bg-white px-4 py-2 font-manrope text-xs font-bold text-[#292907] transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                    >
                        {cancelLabel}
                    </button>
                    <button
                        type="button"
                        disabled={isPending}
                        onClick={onConfirm}
                        className="flex min-w-28 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2 font-manrope text-xs font-bold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                        {isPending && <Spinner className="h-3.5 w-3.5" />}
                        {isPending ? "Working…" : confirmLabel}
                    </button>
                </div>
            </div>
        </ModalPortal>
    );
}
