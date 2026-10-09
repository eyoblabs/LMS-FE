"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/i18n";

export default function PaymentCancelPage() {
  const router = useRouter();
  const { t } = useI18n();

  return (
    <main className="relative w-full overflow-x-hidden bg-[#f8f7f0] dark:bg-[#14180f]">
      <Navbar />
      <section className="flex w-full items-center justify-center px-4 py-24 md:px-6">
        <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-[#babab4] bg-white p-8 text-center dark:border-[#2a3624] dark:bg-[#1e2318]">
          <XCircle className="h-12 w-12 text-[#B45309]" />
          <h1 className="font-bricolage text-xl font-bold text-[#292907] dark:text-[#ece9dd]">
            {t("payments.cancelTitle")}
          </h1>
          <p className="font-sans text-sm text-[#575757] dark:text-[#c9ccbb]">
            {t("payments.cancelBody")}
          </p>
          <div className="flex w-full flex-col gap-3">
            <Button
              onClick={() => router.back()}
              className="h-12 w-full rounded-[40px] bg-[#30402C] font-sans text-sm font-semibold tracking-wide text-white hover:bg-[#40572D] cursor-pointer"
            >
              {t("payments.tryAgain")}
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push("/courses")}
              className="h-12 w-full rounded-[40px] border-[#292907] font-sans text-sm font-semibold text-[#292907] hover:bg-[#292907] hover:text-white dark:border-[#d9a441] dark:text-[#ece9dd] dark:hover:bg-[#d9a441] dark:hover:text-[#14180f] cursor-pointer"
            >
              {t("payments.browseCourses")}
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}