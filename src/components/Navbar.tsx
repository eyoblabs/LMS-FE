"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose, } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { navItems } from "@/data/data";
import Link from "next/link";
import { useAuthStore } from "../app/stores/authStore";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LangToggle } from "@/components/LangToggle";

export const Navbar = () => {
    const isMobile = useIsMobile();
    const router = useRouter();
    const pathname = usePathname();
    const [sheetOpen, setSheetOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const { isAuthenticated, fetchCurrentUser, user } = useAuthStore();

    const getDashboardTarget = () => {
        if (!isAuthenticated) return "/login";
        if (user?.role === "teacher") return "/dashboard/teacher";
        if (user?.role === "admin") return "/dashboard/admin";
        return "/dashboard";
    };

    useEffect(() => {
        fetchCurrentUser();
    }, [fetchCurrentUser]);

    useEffect(() => {
        const handleScroll = () => {
            const sections = navItems
                .map(item => item.href.startsWith("/#") ? item.href.substring(2) : null)
                .filter(Boolean);

            let current = "";
            for (const section of sections) {
                const el = document.getElementById(section!);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 200 && rect.bottom >= 200) {
                        current = `/#${section}`;
                    }
                }
            }

            if (pathname !== "/") {
                current = pathname;
            } else if (!current && window.scrollY < 100) {
                current = "/#about"; // Default to about at the very top
            }

            if (current) setActiveSection(current);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, [pathname]);

    const handleNavClick = (href: string) => {
        setActiveSection(href);
        if (href.startsWith("/#")) {
            const el = document.getElementById(href.substring(2));
            if (el) el.scrollIntoView({ behavior: "smooth" });
            else router.push(href);
        } else {
            router.push(href);
        }
    };

    return (
        <header className="sticky top-0 z-50 pointer-events-none">
            <div className="mx-auto flex w-full max-w-[1728px] items-start justify-center px-4 pt-4 pb-0 sm:px-6 lg:px-8 lg:pt-5 pointer-events-auto">

                {/* Desktop Nav */}
                {!isMobile && (
                    <nav
                        aria-label="Primary"
                        className="sticky top-4 z-50 inline-flex items-center justify-center gap-6 overflow-hidden rounded-[80px] border border-solid border-[#e7e6e6] bg-white/95 backdrop-blur px-1 py-1"
                    >
                        <div className="inline-flex items-center justify-center gap-[24.01px]">
                            <Link href="/">
                                <Image
                                    src="/assets/logo.png"
                                    alt="Logo"
                                    width={48}
                                    height={48}
                                    className="rounded-full bg-[#282906]"
                                    priority
                                />
                            </Link>
                            {navItems.map((item) => {
                                const isActive = activeSection === item.href || (item.href === "/#about" && activeSection === "" && pathname === "/");
                                return (
                                    <Button
                                        key={item.label}
                                        variant="ghost"
                                        data-testid={`nav-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                                        onClick={() => handleNavClick(item.href)}
                                        className={`h-auto rounded-[40px] px-4 py-2.5 font-sans text-base font-medium leading-5.5 tracking-normal hover:bg-transparent ${isActive ? 'text-[#d9a441]' : 'text-[#292907] hover:text-[#d9a441]'
                                            }`}
                                    >
                                        {item.label}
                                    </Button>
                                );
                            })}
                            
                            <div className="flex items-center gap-1 border-l border-border pl-2 ml-2">
                                <LangToggle />
                                <ThemeToggle />
                            </div>

                            <Button
                                data-testid="nav-login"
                                onClick={() => router.push(getDashboardTarget())}
                                className="group relative flex h-[52px] cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-[50px] border border-[#282906] bg-[#282906] pl-6 pr-1.5 font-sans text-base font-medium text-white transition-colors duration-500 hover:text-[#282906]"
                            >

                                <span
                                    className="pointer-events-none absolute inset-y-[5px] right-[6px] w-[40px] rounded-full bg-[#FCFAF5] transition-[width] duration-700 ease-in-out group-hover:w-[calc(100%-12px)]"
                                />
                                <span className="relative z-10">{isAuthenticated ? "DASHBOARD" : "LOG IN"}</span>
                                <div className="relative z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full">
                                    <Image
                                        src="/icons/icon-14.svg"
                                        alt="Arrow Right"
                                        width={40}
                                        height={40}
                                        className="block"
                                    />
                                </div>
                            </Button>
                        </div>
                    </nav>
                )}

                {/* Mobile Nav */}
                {isMobile && (
                    <div className="flex w-full items-center justify-between">
                        <Image
                            src="/assets/logo.png"
                            alt="Logo"
                            width={48}
                            height={48}
                            className="rounded-full bg-[#282906] cursor-pointer"
                            priority
                            onClick={() => router.push('/')}
                        />
                        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                            <SheetTrigger
                                render={<Button variant="ghost" size="icon" aria-label="Open menu" />}
                            >
                                <Menu className="h-6 w-6" />
                            </SheetTrigger>
                            <SheetContent side="right" className="w-70">
                                <nav className="mt-8 flex flex-col gap-4">
                                    {navItems.map((item) => {
                                        const isActive = activeSection === item.href || (item.href === "/#about" && activeSection === "" && pathname === "/");
                                        return (
                                            <SheetClose
                                                key={item.label}
                                                render={
                                                    <Button
                                                        variant="ghost"
                                                        className={`justify-start text-base ${isActive ? 'text-[#d9a441]' : 'text-[#292907]'}`}
                                                        onClick={() => handleNavClick(item.href)}
                                                    />
                                                }
                                            >
                                                {item.label}
                                            </SheetClose>
                                        );
                                    })}
                                    
                                    <div className="flex items-center gap-4 mt-2 mb-2">
                                        <LangToggle />
                                        <ThemeToggle />
                                    </div>

                                    <SheetClose
                                        render={
                                            <Button
                                                className="mt-4 rounded-[40px] bg-[#282906] text-white hover:bg-[#282906]/90 cursor-pointer"
                                                onClick={() => router.push(getDashboardTarget())}
                                            />
                                        }
                                    >
                                        {isAuthenticated ? "DASHBOARD" : "LOGIN"}
                                    </SheetClose>
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                )}
            </div>
        </header>
    );
};