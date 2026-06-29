"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetClose,
} from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { navItems } from "@/data/data";

export const Navbar = () => {
    const isMobile = useIsMobile();
    const router = useRouter();
    const [sheetOpen, setSheetOpen] = useState(false);

    const handleNavClick = (href: string) => {
        if (href.startsWith("#")) {
            const el = document.querySelector(href);
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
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
                            <Image
                                src="/assets/logo.png"
                                alt="Logo"
                                width={48}
                                height={48}
                                className="rounded-full bg-[#282906]"
                                priority
                                onClick={() => router.push('/')}
                            />
                            {navItems.map((item) => (
                                <Button
                                    key={item.label}
                                    variant="ghost"
                                    data-testid={`nav-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                                    onClick={() => handleNavClick(item.href)}
                                    className="h-auto rounded-[40px] px-4 py-2.5 font-sans text-base font-medium leading-5.5 tracking-normal text-[#292907] hover:bg-transparent hover:text-[#292907]"
                                >
                                    {item.label}
                                </Button>
                            ))}
                            <Button
                                data-testid="nav-login"
                                onClick={() => router.push("/login")}
                                className="h-auto rounded-[40px] bg-[#282906] py-3.5 pl-5 pr-17 font-sans text-base font-medium leading-5.5 text-white hover:bg-[#282906]/90 cursor-pointer"
                            >
                                LOGIN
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
                                    {navItems.map((item) => (
                                        <SheetClose
                                            key={item.label}
                                            render={
                                                <Button
                                                    variant="ghost"
                                                    className="justify-start text-base"
                                                    onClick={() => handleNavClick(item.href)}
                                                />
                                            }
                                        >
                                            {item.label}
                                        </SheetClose>
                                    ))}
                                    <SheetClose
                                        render={
                                            <Button
                                                className="mt-4 rounded-[40px] bg-[#282906] text-white hover:bg-[#282906]/90 cursor-pointer"
                                                onClick={() => router.push("/login")}
                                            />
                                        }
                                    >
                                        LOGIN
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