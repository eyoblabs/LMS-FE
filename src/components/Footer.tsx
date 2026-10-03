import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Footer = () => {
    return (
        <footer className="relative w-full overflow-hidden bg-[#292907] dark:bg-[#1a1a06] pt-16 md:pt-24">
            {/* Background grid pattern */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-0 flex h-full items-start justify-center overflow-hidden opacity-10 dark:hidden">
                <Image
                    src="/assets/bg--mask-group-1.png"
                    alt=""
                    width={1280}
                    height={400}
                    aria-hidden="true"
                    className="w-full max-w-7xl object-cover"
                />
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">

                {/* CTA Section */}
                <div className="flex flex-col lg:flex-row justify-between items-center w-full mb-28 gap-10 lg:gap-0 mt-8">
                    {/* Left CTA */}
                    <div className="flex flex-col items-start gap-6 w-full lg:w-1/2">
                        <h2 className="font-bricolage text-[36px] font-bold leading-[1.2] tracking-[-1px] text-white md:text-[44px]">
                            Begin Your <span className="text-[#D9A441] dark:text-[#e5b85e]">Orthodox</span><br />
                            Learning Journey Today.
                        </h2>

                        <div className="flex flex-col gap-4 mt-2">
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-6 w-6 fill-white text-[#292907] dark:text-[#1a1a06]" />
                                <span className="font-manrope text-white text-[15px]">Expert Teachers</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-6 w-6 fill-white text-[#292907]" />
                                <span className="font-manrope text-white text-[15px]">Quality Courses</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="h-6 w-6 fill-white text-[#292907]" />
                                <span className="font-manrope text-white text-[15px]">Recognized certificates</span>
                            </div>
                        </div>
                    </div>

                    {/* Right CTA */}
                    <div className="flex flex-col items-center lg:items-end gap-6 w-full lg:w-1/2">
                        <h3 className="font-bricolage text-[28px] font-bold text-white mb-2 text-center lg:text-right">
                            <span className="text-[#D9A441] dark:text-[#e5b85e]">Knowledge . Faith . Tradition</span><br />
                            All In One Place
                        </h3>

                        <div className="flex flex-col items-center sm:items-start w-full sm:w-[380px] gap-4">
                            {/* Explore Our Courses - Filled */}
                            <Button
                                className="group relative flex h-[52px] w-full sm:w-[380px] cursor-pointer items-center justify-center overflow-hidden rounded-[50px] bg-[#D9A441] pl-6 pr-14 font-manrope text-[13px] font-bold tracking-wider text-white transition-all duration-700 ease-in-out hover:bg-[#c49237] sm:hover:w-[400px]"
                            >
                                <span className="relative z-10">EXPLORE OUR COURSES</span>
                                <div className="absolute right-[6px] top-[6px] z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full transition-all duration-700 ease-in-out group-hover:rotate-45">
                                    <Image src="/icons/icon-21.svg" alt="Arrow" width={40} height={40} />
                                </div>
                            </Button>

                            {/* Explore Our Programs - Outlined */}
                            <Button
                                variant="outline"
                                className="group relative flex h-[52px] w-full sm:w-[380px] cursor-pointer items-center justify-center overflow-hidden rounded-[50px] border border-white/40 bg-transparent pl-6 pr-14 font-manrope text-[13px] font-bold tracking-wider text-white transition-all duration-700 ease-in-out hover:border-white/80 hover:bg-transparent hover:text-white sm:hover:w-[400px]"
                            >
                                <span className="relative z-10">EXPLORE OUR PROGRAMS</span>
                                <div className="absolute right-[6px] top-[6px] z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full transition-all duration-700 ease-in-out group-hover:rotate-45">
                                    <Image src="/icons/icon-21.svg" alt="Arrow" width={40} height={40} />
                                </div>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Main Footer Links */}
                <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-0 pb-20">
                    {/* Brand Info */}
                    <div className="flex flex-col max-w-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <Image src="/icons/logo.svg" alt="Gubaye Bet Logo" width={48} height={48} />
                            <h2 className="font-bricolage text-[36px] md:text-[44px] font-bold text-white tracking-[-1px]">Gubaye Bet</h2>
                        </div>
                        <p className="font-manrope text-[15px] text-[#c4c4b5] dark:text-[#d4d4c5] leading-relaxed pr-8 mb-5">
                            Preserving Orthodox wisdom through modern digital learning
                        </p>

                        {/* Nehemiah Open Source Community Showcase Badge */}
                        <a
                            href="https://www.eotcopensource.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 p-3 rounded-2xl transition-all group max-w-xs"
                        >
                            <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 ">
                                <Image
                                    src="/assets/nehemiah-eotc-logo.png"
                                    alt="ነህምያ Open Source Community"
                                    width={28}
                                    height={34}
                                    className="object-contain max-h-full w-auto"
                                />
                            </div>
                            <div className="flex flex-col text-left">
                                <span className="font-manrope text-[10px] font-bold uppercase tracking-wider text-[#D9A441] dark:text-[#e5b85e]">
                                    Built by Community
                                </span>
                                <span className="font-bricolage text-xs font-bold text-white group-hover:text-[#D9A441] dark:group-hover:text-[#e5b85e] transition-colors">
                                    ነህምያ Open Source
                                </span>
                                <span className="font-manrope text-[10px] text-[#a1a190] dark:text-[#b5b5a5]">
                                    Building for the Glory of God
                                </span>
                            </div>
                        </a>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-16">
                        <div className="flex flex-col gap-4">
                            <h4 className="font-manrope text-[16px] font-bold text-white mb-2">Quick Links</h4>
                            <Link href="/" className="font-manrope text-[13px] text-[#c4c4b5] dark:text-[#d4d4c5] hover:text-white dark:hover:text-[#e5b85e] transition-colors">HOME</Link>
                            <Link href="/#about" className="font-manrope text-[13px] text-[#c4c4b5] dark:text-[#d4d4c5] hover:text-white dark:hover:text-[#e5b85e] transition-colors">ABOUT US</Link>
                            <Link href="/contact" className="font-manrope text-[13px] text-[#c4c4b5] dark:text-[#d4d4c5] hover:text-white dark:hover:text-[#e5b85e] transition-colors">CONTACT US</Link>
                        </div>

                        <div className="flex flex-col gap-4">
                            <h4 className="font-manrope text-[16px] font-bold text-white mb-2">Explore</h4>
                            <Link href="/#programs" className="font-manrope text-[13px] text-[#c4c4b5] dark:text-[#d4d4c5] hover:text-white dark:hover:text-[#e5b85e] transition-colors">PROGRAMS</Link>
                            <Link href="/courses" className="font-manrope text-[13px] text-[#c4c4b5] dark:text-[#d4d4c5] hover:text-white dark:hover:text-[#e5b85e] transition-colors">COURSES</Link>
                            <Link href="/#faq" className="font-manrope text-[13px] text-[#c4c4b5] dark:text-[#d4d4c5] hover:text-white dark:hover:text-[#e5b85e] transition-colors">FAQ</Link>
                        </div>

                        <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
                            <h4 className="font-manrope text-[16px] font-bold text-white mb-2">Policies & Legal</h4>
                            <Link href="/privacy" className="font-manrope text-[13px] text-[#c4c4b5] dark:text-[#d4d4c5] hover:text-white dark:hover:text-[#e5b85e] transition-colors">PRIVACY POLICY</Link>
                            <Link href="/terms" className="font-manrope text-[13px] text-[#c4c4b5] dark:text-[#d4d4c5] hover:text-white dark:hover:text-[#e5b85e] transition-colors">TERMS &amp; CONDITIONS</Link>
                            <Link href="/cookies" className="font-manrope text-[13px] text-[#c4c4b5] dark:text-[#d4d4c5] hover:text-white dark:hover:text-[#e5b85e] transition-colors">COOKIES POLICY</Link>
                            <Link href="/refund-policy" className="font-manrope text-[13px] text-[#c4c4b5] dark:text-[#d4d4c5] hover:text-white dark:hover:text-[#e5b85e] transition-colors">REFUND POLICY</Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom Wrapper with solid background to hide grid */}
            <div className="relative z-10 w-full bg-[#292907] dark:bg-[#141404]">
                <div className="mx-auto flex w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8 pb-8">
                    {/* Legal Entity & Copyright Disclaimer */}
                    <div className="py-4 text-xs text-[#a5a596] dark:text-[#b8b8a8] leading-relaxed border-t border-white/20 dark:border-[#D9A441]/15">
                        <p className="mb-1">
                            <strong>Gubaye Bet EOTC Digital Learning Platform</strong> · Debre Berhan &amp; Addis Ababa, Ethiopia · Contact: <a href="mailto:supportgubaye@gmail.com" className="underline hover:text-white">supportgubaye@gmail.com</a>
                        </p>
                        <p>
                            Proudly engineered by <a href="https://www.eotcopensource.com" target="_blank" rel="noopener noreferrer" className="font-bold text-[#D9A441] dark:text-[#e5b85e] underline hover:text-[#e5b85e] dark:hover:text-[#f0cc7a]">ነህምያ Open Source Community</a>. All courses, liturgical manuscripts, sacred chant notations (Zema), and icons are property of the Ethiopian Orthodox Tewahedo Church and contributing scholars, licensed for personal study. Platform software &copy; 2026 Gubaye Bet.
                        </p>
                    </div>

                    {/* Footer Bottom */}
                    <div className="flex flex-col sm:flex-row items-center justify-between py-6 border-t border-white/20 dark:border-[#D9A441]/15 gap-4">
                        <p className="font-manrope text-[13px] text-[#c4c4b5] dark:text-[#d4d4c5]">
                            &copy; 2026 Gubaye Bet
                        </p>
                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            <a
                                href="https://t.me/gubayie"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Telegram"
                                className="group/icon w-9 h-9 rounded-full bg-white/10 dark:bg-[#D9A441]/8 dark:border dark:border-[#D9A441]/20 flex items-center justify-center hover:bg-[#D9A441] dark:hover:bg-[#D9A441]/25 dark:hover:border-[#e5b85e]/60 hover:scale-110 dark:hover:shadow-[0_0_12px_rgba(217,164,65,0.3)] transition-all duration-300"
                            >
                                <Image src="/icons/social-telegram.svg" alt="Telegram" width={16} height={16} className="opacity-60 group-hover/icon:opacity-100 invert transition-opacity duration-300" />
                            </a>
                            <a
                                href="https://www.youtube.com/@birhanzetabor"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube"
                                className="group/icon w-9 h-9 rounded-full bg-white/10 dark:bg-[#D9A441]/8 dark:border dark:border-[#D9A441]/20 flex items-center justify-center hover:bg-[#D9A441] dark:hover:bg-[#D9A441]/25 dark:hover:border-[#e5b85e]/60 hover:scale-110 dark:hover:shadow-[0_0_12px_rgba(217,164,65,0.3)] transition-all duration-300"
                            >
                                <Image src="/icons/social-youtube.svg" alt="YouTube" width={16} height={16} className="opacity-60 group-hover/icon:opacity-100 invert transition-opacity duration-300" />
                            </a>
                            <a
                                href="https://web.facebook.com/Theotokos.dt"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="group/icon w-9 h-9 rounded-full bg-white/10 dark:bg-[#D9A441]/8 dark:border dark:border-[#D9A441]/20 flex items-center justify-center hover:bg-[#D9A441] dark:hover:bg-[#D9A441]/25 dark:hover:border-[#e5b85e]/60 hover:scale-110 dark:hover:shadow-[0_0_12px_rgba(217,164,65,0.3)] transition-all duration-300"
                            >
                                <Image src="/icons/social-facebook.svg" alt="Facebook" width={16} height={16} className="opacity-60 group-hover/icon:opacity-100 invert transition-opacity duration-300" />
                            </a>
                            <a
                                href="https://tiktok.com/@ztabor60"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok"
                                className="group/icon w-9 h-9 rounded-full bg-white/10 dark:bg-[#D9A441]/8 dark:border dark:border-[#D9A441]/20 flex items-center justify-center hover:bg-[#D9A441] dark:hover:bg-[#D9A441]/25 dark:hover:border-[#e5b85e]/60 hover:scale-110 dark:hover:shadow-[0_0_12px_rgba(217,164,65,0.3)] transition-all duration-300"
                            >
                                <Image src="/icons/social-tiktok.svg" alt="TikTok" width={16} height={16} className="opacity-60 group-hover/icon:opacity-100 invert transition-opacity duration-300" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};
