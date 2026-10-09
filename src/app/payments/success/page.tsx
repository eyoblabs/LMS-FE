"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Loader2, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/i18n";

import { useCourseStore } from "@/stores/useCourseStore";

type VerifyState = "verifying" | "success" | "error";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const { t } = useI18n();
  const verifyPayment = useCourseStore((s) => s.verifyPayment);
  const { width, height } = useWindowSize();
  const [state, setState] = useState<VerifyState>("verifying");
  const [errorMessage, setErrorMessage] = useState("");
  const [celebrate, setCelebrate] = useState(true);

  const runVerification = useCallback(async () => {
    try {
      const params = new URLSearchParams(window.location.search);
      const paymentId = params.get("payment_id");
      const txRef = params.get("tx_ref");
      if (!paymentId && !txRef) {
        setErrorMessage(t("payments.errorNoReference"));
        setState("error");
        return;
      }
      const res = await verifyPayment({ paymentId, txRef });
      if (res.success) {
        setState("success");
      } else {
        setErrorMessage(res.error || t("payments.errorNotConfirmed"));
        setState("error");
      }
    } catch {
      setErrorMessage(t("payments.errorUnreachable"));
      setState("error");
    }
  }, [verifyPayment, t]);

  const handleRetry = () => {
    setState("verifying");
    setErrorMessage("");
    void runVerification();
  };

  useEffect(() => {
    void Promise.resolve().then(runVerification);
  }, [runVerification]);

  useEffect(() => {
    if (state !== "success") return;
    const celebrateTimer = setTimeout(() => setCelebrate(false), 6000);
    // Removed auto-redirect to dashboard - user can click button manually
    return () => {
      clearTimeout(celebrateTimer);
    };
  }, [state]);

  return (
    <main className="relative w-full overflow-x-hidden bg-[#f8f7f0] dark:bg-[#14180f]">
      <Navbar />
      {state === "success" && celebrate && width > 0 && height > 0 && (
        <Confetti width={width} height={height} numberOfPieces={350} recycle={false} colors={["#30402C", "#40572D", "#D9A441", "#292907", "#82a15d"]} />
      )}
      <section className="flex w-full items-center justify-center px-4 py-24 md:px-6">
        <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl bg-white dark:bg-[#1e2318] p-8 text-center shadow-xs border border-transparent dark:border-[#2a3624]">
          {state === "verifying" && (
            <>
              <Loader2 className="h-12 w-12 animate-spin text-[#30402C] dark:text-[#a8c99e]" />
              <h1 className="font-bricolage text-xl font-bold text-[#292907] dark:text-[#ece9dd]">{t("payments.verifyingTitle")}</h1>
              <p className="font-sans text-sm text-[#575757] dark:text-[#c9ccbb]">{t("payments.verifyingBody")}</p>
            </>
          )}

          {state === "success" && (
            <>
              <div className="w-24 h-24 flex items-center justify-center">
                <Image
                  src="/icons/icons8-verified-account-transparent.gif"
                  alt={t("payments.verifiedAlt")}
                  width={80}
                  height={80}
                  unoptimized
                  className="object-contain mix-blend-multiply dark:mix-blend-screen"
                />
              </div>
              <h1 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">{t("payments.successTitle")}</h1>
              <p className="font-sans text-sm text-[#575757] dark:text-[#c9ccbb]">
                {t("payments.successBody")}
              </p>
              <div className="flex w-full flex-col gap-3">
                <Button
                  onClick={() => router.push("/dashboard")}
                  className="h-12 w-full rounded-[40px] bg-[#30402C] font-sans text-sm font-semibold tracking-wide text-white hover:bg-[#40572D] cursor-pointer"
                >
                  {t("payments.goToDashboard")}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/courses")}
                  className="h-12 w-full rounded-[40px] border-[#292907] font-sans text-sm font-semibold text-[#292907] hover:bg-[#292907] hover:text-white dark:border-[#d9a441] dark:text-[#ece9dd] dark:hover:bg-[#d9a441] dark:hover:text-[#14180f] cursor-pointer"
                >
                  {t("payments.browseMoreCourses")}
                </Button>
              </div>
            </>
          )}

          {state === "error" && (
            <>
              <XCircle className="h-12 w-12 text-[#B45309]" />
              <h1 className="font-bricolage text-xl font-bold text-[#292907] dark:text-[#ece9dd]">{t("payments.errorTitle")}</h1>
              <p className="font-sans text-sm text-[#575757] dark:text-[#c9ccbb]">{errorMessage || t("payments.errorFallback")}</p>
              <div className="flex w-full flex-col gap-3">
                <Button
                  onClick={handleRetry}
                  className="h-12 w-full rounded-[40px] bg-[#30402C] font-sans text-sm font-semibold tracking-wide text-white hover:bg-[#40572D] cursor-pointer"
                >
                  {t("payments.tryAgain")}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/dashboard")}
                  className="h-12 w-full rounded-[40px] border-[#292907] font-sans text-sm font-semibold text-[#292907] hover:bg-[#292907] hover:text-white dark:border-[#d9a441] dark:text-[#ece9dd] dark:hover:bg-[#d9a441] dark:hover:text-[#14180f] cursor-pointer"
                >
                  {t("payments.goToDashboard")}
                </Button>
              </div>
            </>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}