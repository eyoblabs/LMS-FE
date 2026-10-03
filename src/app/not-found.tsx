import Link from "next/link"
import Image from "next/image"
import { Home, Mail } from "lucide-react"

export const metadata = {
    title: "Page Not Found | Gubaye Bet",
    description: "The page you are looking for could not be found.",
}

export default function NotFound() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-brand-beige dark:bg-[#12160d] px-4 py-16 text-center">
            <div className="w-full max-w-md">
                <Link href="/" className="mb-10 inline-block" aria-label="Gubaye Bet home">
                    <Image
                        src="/assets/logo.png"
                        alt="Gubaye Bet"
                        width={52}
                        height={52}
                        className="rounded-full bg-[#282906]"
                        priority
                    />
                </Link>

                <p className="font-bricolage text-[112px] leading-none font-bold tracking-tight text-[#292907] dark:text-[#ece9dd]">
                    4<span className="text-brand-gold">0</span>4
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.3em] text-[#737669] dark:text-[#a0a597]">
                    Page not found
                </p>

                <h1 className="mt-6 font-bricolage text-2xl font-semibold text-[#292907] dark:text-[#ece9dd]">
                    This page has left the class
                </h1>
                <p className="mt-3 font-manrope text-sm leading-relaxed text-[#737669] dark:text-[#c9ccbb]">
                    The page you are looking for doesn&apos;t exist, was moved, or is still being
                    uploaded. Let&apos;s get you back to learning.
                </p>

                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-full bg-[#292907] px-6 py-2.5 font-manrope text-sm font-semibold text-white transition hover:bg-[#1D2B20] dark:bg-[#d9a441] dark:text-[#12160d] dark:hover:bg-[#e5b85e]"
                    >
                        <Home className="w-4 h-4" />
                        Back to home
                    </Link>
                    <Link
                        href="mailto:Supportgubaye@gmail.com"
                        className="inline-flex items-center gap-2 rounded-full border border-[#E8E6DC] bg-white px-6 py-2.5 font-manrope text-sm font-semibold text-[#292907] transition hover:bg-[#F5F4EE] dark:border-[#2a3624] dark:bg-[#1e2318] dark:text-[#ece9dd] dark:hover:bg-[#252c1e]"
                    >
                        <Mail className="w-4 h-4" />
                        Contact support
                    </Link>
                </div>
            </div>
        </main>
    )
}
