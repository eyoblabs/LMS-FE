"use client";

import React, { useState, useEffect } from "react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { GemgamiSidebarBrand } from "./GemgamiSidebarBrand";
import { GemgamiSidebarNav } from "./GemgamiSidebarNav";
import { GemgamiSidebarFooter } from "./GemgamiSidebarFooter";
import { useGemgamiUIStore } from "@/stores/gemgami/useGemgamiUIStore";
import { cn } from "@/lib/utils";

export function GemgamiSidebar() {
  const {
    isMobileSidebarOpen,
    setMobileSidebarOpen,
    isSidebarCollapsed,
    toggleSidebarCollapsed,
    fetchBadges,
  } = useGemgamiUIStore();

  const [isHovered, setIsHovered] = useState(false);
  const effectiveCollapsed = isSidebarCollapsed && !isHovered;

  useEffect(() => {
    fetchBadges();
  }, [fetchBadges]);

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        onMouseEnter={() => {
          if (isSidebarCollapsed) setIsHovered(true);
        }}
        onMouseLeave={() => {
          setIsHovered(false);
        }}
        className={cn(
          "side hidden lg:flex flex-col h-screen sticky top-0 border-r border-[#E8E6DC] dark:border-[#2A2F22] z-40 bg-white dark:bg-[#1A2318] text-[#292907] dark:text-[#ECE9DD] transition-all duration-300 ease-in-out shrink-0",
          effectiveCollapsed ? "w-18" : "w-62"
        )}
      >
        <GemgamiSidebarBrand
          effectiveCollapsed={effectiveCollapsed}
          onToggleCollapse={toggleSidebarCollapsed}
        />
        <GemgamiSidebarNav effectiveCollapsed={effectiveCollapsed} />
        <GemgamiSidebarFooter
          effectiveCollapsed={effectiveCollapsed}
          onToggleCollapse={toggleSidebarCollapsed}
        />
      </aside>

      {/* Mobile Drawer */}
      <div className="lg:hidden">
        <Sheet open={isMobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
          <SheetContent
            side="left"
            className="p-0 w-72 max-w-[85vw] border-r border-[#E8E6DC] dark:border-[#2A2F22] bg-white dark:bg-[#1A2318] flex flex-col h-full"
          >
            <GemgamiSidebarBrand
              effectiveCollapsed={false}
              isMobile={true}
              onCloseMobile={() => setMobileSidebarOpen(false)}
            />
            <GemgamiSidebarNav
              effectiveCollapsed={false}
              onItemClick={() => setMobileSidebarOpen(false)}
            />
            <GemgamiSidebarFooter effectiveCollapsed={false} />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
