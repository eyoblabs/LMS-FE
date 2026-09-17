"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { XCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PaymentCancelPage() {
  const router = useRouter();

  return (
    <main className="relative w-full overflow-x-hidden bg-[#f8f7f0]">
      <Navbar />
      <section className="flex w-full items-center justify-center px-4 py-24 md:px-6">
        <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-[#babab4] bg-white p-8 text-center">
          <XCircle className="h-12 w-12 text-[#B45309]" />
          <h1 className="font-bricolage text-xl font-bold text-[#292907]">
            Payment cancelled
          </h1>
          <p className="font-sans text-sm text-[#575757]">
            No charge was made. You can retry the payment whenever you are
            ready.
          </p>
          <div className="flex w-full flex-col gap-3">
            <Button
              onClick={() => router.back()}
              className="h-12 w-full rounded-[40px] bg-[#30402C] font-sans text-sm font-semibold tracking-wide text-white hover:bg-[#40572D]"
            >
              TRY AGAIN
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push("/courses")}
              className="h-12 w-full rounded-[40px] border-[#292907] font-sans text-sm font-semibold text-[#292907] hover:bg-[#292907] hover:text-white"
            >
              BROWSE COURSES
            </Button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}