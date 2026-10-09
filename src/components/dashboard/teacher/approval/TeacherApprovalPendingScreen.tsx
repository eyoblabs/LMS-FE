"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Clock, LogOut, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useI18n } from "@/i18n";
import { Button } from "@/components/ui/button";

/**
 * Full-screen gate shown to unapproved teachers inside /dashboard/teacher.
 *
 * The first visit auto-submits an approval request (notifies every admin)
 * so the pending state never silently sits without a review. A manual
 * "Request approval" button re-sends when the teacher comes back.
 */
export function TeacherApprovalPendingScreen() {
  const { t } = useI18n();
  const router = useRouter();
  const { user, fetchCurrentUser, requestTeacherApproval, logout } = useAuthStore();
  const [requesting, setRequesting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const autoRequested = useRef(false);

  const requested = Boolean(user?.teacherApprovalRequestedAt);

  useEffect(() => {
    if (!user || user.role !== "teacher") return;
    if (user.isApprovedTeacher) return;
    if (autoRequested.current) return;
    if (requested) return;

    autoRequested.current = true;
    const submit = async () => {
      try {
        await requestTeacherApproval();
      } catch {
        // Non-blocking: the manual button remains available.
      }
    };
    submit();
  }, [user, requested, requestTeacherApproval]);

  // While pending, keep polling the profile so the dashboard unlocks the
  // moment an admin approves the account — no manual refresh required.
  useEffect(() => {
    if (user?.isApprovedTeacher) return;
    const id = setInterval(() => {
      fetchCurrentUser();
    }, 20000);
    return () => clearInterval(id);
  }, [user?.isApprovedTeacher, fetchCurrentUser]);

  const handleRequest = async () => {
    setError(null);
    setRequesting(true);
    try {
      await requestTeacherApproval();
    } catch {
      setError(t("teacherApproval.requestFailed"));
    } finally {
      setRequesting(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF8F2] p-6">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E8E6DC] shadow-lg p-8 flex flex-col items-center text-center">
        <div className="w-18 h-18 rounded-2xl bg-[#F6F1E2] flex items-center justify-center mb-5">
          <Image
            src="/assets/icons8-sand-timer-transparent.gif"
            alt="Waiting list sand timer"
            width={48}
            height={48}
            unoptimized
            className="w-12 h-12 object-contain mix-blend-multiply"
            priority
          />
        </div>

        <h1 className="font-bricolage text-2xl font-bold text-[#292907] mb-1.5">
          {t("teacherApproval.title")}
        </h1>
        <p className="font-manrope text-sm text-[#55574F] leading-relaxed mb-4">
          {t("teacherApproval.subtitle")}
        </p>

        <div className="w-full bg-[#FAF8F2] border border-[#E8E6DC] rounded-xl p-3.5 text-left mb-4">
          <p className="text-xs text-[#77796E] leading-relaxed">
            {t("teacherApproval.pendingNote")}
          </p>
        </div>

        {requested ? (
          <div className="w-full flex items-center gap-2.5 bg-[#F6F4EA] border border-[#E8DFC4] rounded-xl p-3.5 mb-4">
            <Clock className="w-4 h-4 text-[#8A6D1F] shrink-0" />
            <div className="text-left">
              <p className="text-xs font-bold text-[#292907]">
                {t("teacherApproval.requested")}
              </p>
              <p className="text-[11px] text-[#77796E] leading-snug">
                {t("teacherApproval.requestedNote")}
              </p>
            </div>
          </div>
        ) : (
          <Button
            type="button"
            onClick={handleRequest}
            disabled={requesting}
            className="w-full h-11 bg-[#30402C] hover:bg-[#40572D] text-white font-bold rounded-xl mb-4 cursor-pointer disabled:opacity-60"
          >
            {requesting
              ? t("teacherApproval.requestingApproval")
              : t("teacherApproval.requestApproval")}
          </Button>
        )}

        {error && (
          <p className="text-[12px] font-semibold text-[#A33A2C] mb-4">{error}</p>
        )}

        <p className="flex items-center gap-1.5 text-[11px] text-[#77796E] mb-5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#556B3A]" />
          {t("teacherApproval.contactAdmin")}
        </p>

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-[12px] font-semibold text-[#77796E] hover:text-[#292907] transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          {t("teacherApproval.logout")}
        </button>
      </div>
    </div>
  );
}