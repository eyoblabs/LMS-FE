"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Loader2, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";

type VerifyState = "verifying" | "success" | "error";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const { width, height } = useWindowSize();
  const [state, setState] = useState<VerifyState>("verifying");
  const [errorMessage, setErrorMessage] = useState("");
  const [celebrate, setCelebrate] = useState(true);

  const runVerification = async () => {
    try {
      const params = new URLSearchParams(window.location.search);
      const paymentId = params.get("payment_id");
      const txRef = params.get("tx_ref");
      if (!paymentId && !txRef) {
        setErrorMessage("No payment reference was found in the URL.");
        setState("error");
        return;
      }
      const res = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payment_id: paymentId, tx_ref: txRef }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setState("success");
      } else {
        setErrorMessage(data.error || "Your payment could not be confirmed yet. Please try again.");
        setState("error");
      }
    } catch {
      setErrorMessage("Could not reach the payment service. Please try again.");
      setState("error");
    }
  };

  const handleRetry = () => {
    setState("verifying");
    setErrorMessage("");
    void runVerification();
  };

  useEffect(() => {
    void Promise.resolve().then(runVerification);
  }, []);

  useEffect(() => {
    if (state !== "success") return;
    const celebrateTimer = setTimeout(() => setCelebrate(false), 6000);
    const redirectTimer = setTimeout(() => router.replace("/dashboard"), 4000);
    return () => {
      clearTimeout(celebrateTimer);
      clearTimeout(redirectTimer);
    };
  }, [state, router]);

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
              <h1 className="font-bricolage text-xl font-bold text-[#292907] dark:text-[#ece9dd]">Confirming your payment...</h1>
              <p className="font-sans text-sm text-[#575757] dark:text-[#c9ccbb]">Please wait while we verify your transaction.</p>
            </>
          )}

          {state === "success" && (
            <>
              <div className="w-24 h-24 flex items-center justify-center">
                <Image
                  src="/icons/icons8-verified-account.gif"
                  alt="Payment Verified"
                  width={80}
                  height={80}
                  unoptimized
                  className="object-contain"
                />
              </div>
              <h1 className="font-bricolage text-2xl font-bold text-[#292907] dark:text-[#ece9dd]">Payment successful</h1>
              <p className="font-sans text-sm text-[#575757] dark:text-[#c9ccbb]">
                Your enrollment is confirmed. Your course is now available in your dashboard.
              </p>
              <div className="flex w-full flex-col gap-3">
                <Button
                  onClick={() => router.push("/dashboard")}
                  className="h-12 w-full rounded-[40px] bg-[#30402C] font-sans text-sm font-semibold tracking-wide text-white hover:bg-[#40572D] cursor-pointer"
                >
                  GO TO MY DASHBOARD
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/courses")}
                  className="h-12 w-full rounded-[40px] border-[#292907] font-sans text-sm font-semibold text-[#292907] hover:bg-[#292907] hover:text-white dark:border-[#d9a441] dark:text-[#ece9dd] dark:hover:bg-[#d9a441] dark:hover:text-[#14180f] cursor-pointer"
                >
                  BROWSE MORE COURSES
                </Button>
              </div>
            </>
          )}

          {state === "error" && (
            <>
              <XCircle className="h-12 w-12 text-[#B45309]" />
              <h1 className="font-bricolage text-xl font-bold text-[#292907] dark:text-[#ece9dd]">Could not confirm payment</h1>
              <p className="font-sans text-sm text-[#575757] dark:text-[#c9ccbb]">{errorMessage || "If you were charged, your access will be granted shortly."}</p>
              <div className="flex w-full flex-col gap-3">
                <Button
                  onClick={handleRetry}
                  className="h-12 w-full rounded-[40px] bg-[#30402C] font-sans text-sm font-semibold tracking-wide text-white hover:bg-[#40572D] cursor-pointer"
                >
                  TRY AGAIN
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push("/dashboard")}
                  className="h-12 w-full rounded-[40px] border-[#292907] font-sans text-sm font-semibold text-[#292907] hover:bg-[#292907] hover:text-white dark:border-[#d9a441] dark:text-[#ece9dd] dark:hover:bg-[#d9a441] dark:hover:text-[#14180f] cursor-pointer"
                >
                  GO TO MY DASHBOARD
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