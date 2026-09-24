"use client";

import React from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";

interface RoleStepProps {
  onSelectRole: (role: "student" | "teacher" | "admin") => void;
  onBack?: () => void;
}

export function RoleStep({ onSelectRole, onBack }: RoleStepProps) {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="text-center space-y-2 mb-8">
        <h1 className="text-4xl font-bricolage font-bold text-[#292907]">Welcome to Gubaye bet</h1>
        <p className="text-lg font-manrope text-[#575757]">What&apos;s your role?</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-lg mx-auto">
        {[
          { role: "student" as const, title: "Student", desc: "Learn and grow", icon: "/assets/student.png" },
          { role: "teacher" as const, title: "Teacher", desc: "Share knowledge", icon: "/assets/teacher (2).png" },
        ].map(({ role, title, desc, icon }) => (
          <Card
            key={role}
            className="p-8 cursor-pointer border-2 border-[#e9e9e9] hover:border-[#d9a441] bg-white transition-all duration-300 hover:scale-105 hover:shadow-lg group"
            onClick={() => onSelectRole(role)}
          >
            <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
              <Image src={icon} alt={title} width={48} height={48} />
            </div>
            <h3 className="text-xl font-bold mb-2 text-[#292907]">{title}</h3>
            <p className="text-sm text-[#575757]">{desc}</p>
          </Card>
        ))}
      </div>

      {onBack && (
        <div className="flex justify-start max-w-lg mx-auto pt-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#575757] hover:text-[#292907] transition-colors cursor-pointer"
          >
            ← Back to language selection
          </button>
        </div>
      )}
    </div>
  );
}
