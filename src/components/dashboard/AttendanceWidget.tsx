"use client";

import { cn } from "@/lib/utils";
import Kenat from "kenat";
import { useEffect, useState } from "react";

export function AttendanceWidget() {
  const [ethDate, setEthDate] = useState("");
  const [weekDays, setWeekDays] = useState<{day: string, status: string}[]>([]);

  useEffect(() => {
    const today = new Kenat();
    // Use Amharic with Geez numerals for a very authentic look
    setEthDate(today.formatInGeezAmharic());

    const amharicDays = ['እሑድ', 'ሰኞ', 'ማክሰኞ', 'ረቡዕ', 'ሐሙስ', 'አርብ', 'ቅዳሜ'];
    
    // Generate last 7 days including today
    const days = Array.from({ length: 7 }).map((_, i) => {
      const date = today.addDays(- (6 - i));
      
      // Get the first character of the day for the UI (e.g. 'ሰ' for ሰኞ)
      const dayName = amharicDays[date.weekday()];
      const shortDay = dayName.charAt(0);
      
      // Mock some attendance data based on the loop index
      let status = 'present';
      if (i === 3) status = 'absent';
      
      // Mark weekends (Saturday=6, Sunday=0) as empty usually, but for LMS it might be different
      if (date.weekday() === 0 || date.weekday() === 6) status = 'empty'; 
      // Guarantee today is present just for visual 
      if (i === 6) status = 'present';

      return {
        day: shortDay,
        status
      };
    });

    setWeekDays(days);
  }, []);

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-sm mt-4 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Attendance</h2>
          <p className="text-[10px] text-muted-foreground mt-1 font-medium">{ethDate}</p>
        </div>
        <span className="text-[10px] font-bold text-brand-gold bg-brand-gold/10 px-2 py-1 rounded-full">92%</span>
      </div>
      
      <div className="flex justify-between gap-1 mb-6 px-2">
        {weekDays.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-3">
            <span className="text-[10px] font-bold text-foreground">{d.day}</span>
            <div 
              className={cn(
                "h-4 w-4 rounded-full transition-transform hover:scale-125 duration-300 cursor-pointer",
                d.status === "present" && "bg-brand-gold",
                d.status === "absent" && "bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.4)]",
                d.status === "empty" && "bg-brand-gold/20"
              )}
            />
          </div>
        ))}
      </div>
      
      <p className="text-[10px] text-brand-gold font-medium leading-relaxed px-2 text-center">
        Yonas has maintained perfect attendance in Zema Bet for 4 consecutive weeks.
      </p>
    </div>
  );
}
